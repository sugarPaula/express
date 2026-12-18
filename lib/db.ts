// Neon serverless data layer for shipments + tracking events.
// Self-provisions its schema on first use, so the only setup required is
// setting DATABASE_URL (a Neon connection string) in the environment.

import { neon } from "@neondatabase/serverless";
import { randomUUID } from "crypto";
import type {
  Shipment,
  ShipmentStatus,
  NewShipmentInput,
  NewEventInput,
} from "./types";

type Sql = ReturnType<typeof neon>;

export function hasDb() {
  return Boolean(process.env.DATABASE_URL);
}

let _sql: Sql | null = null;
function db(): Sql {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }
  if (!_sql) _sql = neon(process.env.DATABASE_URL);
  return _sql;
}

let schemaReady: Promise<void> | null = null;
function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    const sql = db();
    schemaReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS shipments (
          id TEXT PRIMARY KEY,
          tracking_id TEXT UNIQUE NOT NULL,
          recipient TEXT NOT NULL DEFAULT '',
          destination TEXT NOT NULL,
          service TEXT NOT NULL DEFAULT 'Standard',
          weight TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'Awaiting pickup',
          statuses TEXT NOT NULL DEFAULT '[]',
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )`;
      // Keep existing databases in step with the current schema.
      await sql`ALTER TABLE shipments ADD COLUMN IF NOT EXISTS weight TEXT NOT NULL DEFAULT ''`;
      await sql`ALTER TABLE shipments ADD COLUMN IF NOT EXISTS statuses TEXT NOT NULL DEFAULT '[]'`;
      await sql`
        CREATE TABLE IF NOT EXISTS tracking_events (
          id TEXT PRIMARY KEY,
          shipment_id TEXT NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
          stage TEXT NOT NULL,
          title TEXT NOT NULL,
          location TEXT NOT NULL DEFAULT '',
          at TEXT NOT NULL DEFAULT '',
          timestamp TEXT NOT NULL DEFAULT '',
          position INT NOT NULL DEFAULT 0,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )`;
      await sql`CREATE INDEX IF NOT EXISTS idx_events_shipment ON tracking_events(shipment_id)`;
    })().catch((e) => {
      // Reset so a later request can retry provisioning.
      schemaReady = null;
      throw e;
    });
  }
  return schemaReady;
}

function fmtLastUpdate(d: Date) {
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function genTrackingId() {
  const n = Math.floor(100000000 + Math.random() * 900000000);
  return `SX${n}`;
}

// ----- row shapes -----
type ShipmentRow = {
  id: string;
  tracking_id: string;
  recipient: string;
  destination: string;
  service: string;
  weight: string;
  status: string;
  statuses: string;
  updated_at: string;
};

function parseStatuses(raw: string): string[] {
  try {
    const v = JSON.parse(raw || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

// Ensure any group a step references is represented, even for legacy rows
// whose statuses array was never populated.
function statusesWithFallback(statuses: string[], events: EventRow[]): string[] {
  const out = [...statuses];
  for (const e of events) if (e.stage && !out.includes(e.stage)) out.push(e.stage);
  return out;
}
type EventRow = {
  id: string;
  stage: string;
  title: string;
  location: string;
  at: string;
  timestamp: string;
};

async function mapShipment(row: ShipmentRow): Promise<Shipment> {
  const sql = db();
  const events = (await sql`
    SELECT id, stage, title, location, at, timestamp
    FROM tracking_events
    WHERE shipment_id = ${row.id}
    ORDER BY position ASC, created_at ASC
  `) as EventRow[];
  return {
    trackingId: row.tracking_id,
    recipient: row.recipient,
    destination: row.destination,
    service: row.service,
    weight: row.weight ?? "",
    status: row.status as ShipmentStatus,
    statuses: statusesWithFallback(parseStatuses(row.statuses), events),
    lastUpdate: fmtLastUpdate(new Date(row.updated_at)),
    events: events.map((e) => ({
      id: e.id,
      stage: e.stage,
      title: e.title,
      location: e.location,
      timestamp: e.timestamp,
      at: e.at || undefined,
    })),
  };
}

async function shipmentRowByTracking(trackingId: string): Promise<ShipmentRow | null> {
  const sql = db();
  const rows = (await sql`
    SELECT id, tracking_id, recipient, destination, service, weight, status, statuses, updated_at
    FROM shipments WHERE lower(tracking_id) = lower(${trackingId}) LIMIT 1
  `) as ShipmentRow[];
  return rows[0] ?? null;
}

async function touch(shipmentId: string) {
  const sql = db();
  await sql`UPDATE shipments SET updated_at = now() WHERE id = ${shipmentId}`;
}

// ----- public API -----

export async function listShipments(): Promise<Shipment[]> {
  await ensureSchema();
  const sql = db();
  const rows = (await sql`
    SELECT id, tracking_id, recipient, destination, service, weight, status, statuses, updated_at
    FROM shipments ORDER BY created_at DESC
  `) as ShipmentRow[];
  return Promise.all(rows.map(mapShipment));
}

export async function getShipment(trackingId: string): Promise<Shipment | null> {
  await ensureSchema();
  const row = await shipmentRowByTracking(trackingId);
  return row ? mapShipment(row) : null;
}

export async function createShipment(
  input: NewShipmentInput,
  firstEvent: NewEventInput,
): Promise<Shipment> {
  await ensureSchema();
  const sql = db();
  const id = randomUUID();
  let trackingId = genTrackingId();
  // Avoid the rare collision on the unique tracking_id.
  for (let i = 0; i < 5; i++) {
    const exists = await shipmentRowByTracking(trackingId);
    if (!exists) break;
    trackingId = genTrackingId();
  }
  const initialStatuses = JSON.stringify([firstEvent.stage]);
  await sql`
    INSERT INTO shipments (id, tracking_id, recipient, destination, service, weight, status, statuses)
    VALUES (${id}, ${trackingId}, ${input.recipient}, ${input.destination}, ${input.service}, ${input.weight}, ${firstEvent.stage}, ${initialStatuses})
  `;
  await sql`
    INSERT INTO tracking_events (id, shipment_id, stage, title, location, at, timestamp, position)
    VALUES (${randomUUID()}, ${id}, ${firstEvent.stage}, ${firstEvent.title}, ${firstEvent.location}, ${firstEvent.at}, ${firstEvent.timestamp}, 0)
  `;
  const row = await shipmentRowByTracking(trackingId);
  return mapShipment(row!);
}

async function setStatuses(shipmentId: string, statuses: string[]) {
  const sql = db();
  await sql`UPDATE shipments SET statuses = ${JSON.stringify(statuses)}, updated_at = now() WHERE id = ${shipmentId}`;
}

export async function addStatusGroup(
  trackingId: string,
  name: string,
): Promise<Shipment | null> {
  await ensureSchema();
  const row = await shipmentRowByTracking(trackingId);
  if (!row) return null;
  const list = parseStatuses(row.statuses);
  if (!list.some((s) => s.toLowerCase() === name.toLowerCase())) {
    list.push(name);
    await setStatuses(row.id, list);
  }
  const fresh = await shipmentRowByTracking(trackingId);
  return mapShipment(fresh!);
}

export async function renameStatusGroup(
  trackingId: string,
  oldName: string,
  newName: string,
): Promise<Shipment | null> {
  await ensureSchema();
  const sql = db();
  const row = await shipmentRowByTracking(trackingId);
  if (!row) return null;
  const list = parseStatuses(row.statuses).map((s) => (s === oldName ? newName : s));
  await setStatuses(row.id, list);
  await sql`UPDATE tracking_events SET stage = ${newName} WHERE shipment_id = ${row.id} AND stage = ${oldName}`;
  if (row.status === oldName) {
    await sql`UPDATE shipments SET status = ${newName} WHERE id = ${row.id}`;
  }
  const fresh = await shipmentRowByTracking(trackingId);
  return mapShipment(fresh!);
}

export async function deleteStatusGroup(
  trackingId: string,
  name: string,
): Promise<Shipment | null> {
  await ensureSchema();
  const sql = db();
  const row = await shipmentRowByTracking(trackingId);
  if (!row) return null;
  const list = parseStatuses(row.statuses).filter((s) => s !== name);
  await setStatuses(row.id, list);
  await sql`DELETE FROM tracking_events WHERE shipment_id = ${row.id} AND stage = ${name}`;
  if (row.status === name) {
    await sql`UPDATE shipments SET status = ${list[0] ?? ""} WHERE id = ${row.id}`;
  }
  const fresh = await shipmentRowByTracking(trackingId);
  return mapShipment(fresh!);
}

export async function updateStatus(
  trackingId: string,
  status: ShipmentStatus,
): Promise<Shipment | null> {
  await ensureSchema();
  const sql = db();
  const row = await shipmentRowByTracking(trackingId);
  if (!row) return null;
  await sql`UPDATE shipments SET status = ${status}, updated_at = now() WHERE id = ${row.id}`;
  const fresh = await shipmentRowByTracking(trackingId);
  return mapShipment(fresh!);
}

export async function addEvent(
  trackingId: string,
  ev: NewEventInput,
): Promise<Shipment | null> {
  await ensureSchema();
  const sql = db();
  const row = await shipmentRowByTracking(trackingId);
  if (!row) return null;
  const posRows = (await sql`
    SELECT COALESCE(MAX(position) + 1, 0) AS next FROM tracking_events WHERE shipment_id = ${row.id}
  `) as { next: number }[];
  const position = Number(posRows[0]?.next ?? 0);
  await sql`
    INSERT INTO tracking_events (id, shipment_id, stage, title, location, at, timestamp, position)
    VALUES (${randomUUID()}, ${row.id}, ${ev.stage}, ${ev.title}, ${ev.location}, ${ev.at}, ${ev.timestamp}, ${position})
  `;
  // Register the status group if this step introduces a new one.
  const list = parseStatuses(row.statuses);
  if (ev.stage && !list.includes(ev.stage)) {
    list.push(ev.stage);
    await setStatuses(row.id, list);
  }
  await touch(row.id);
  const fresh = await shipmentRowByTracking(trackingId);
  return mapShipment(fresh!);
}

export async function updateEvent(
  trackingId: string,
  eventId: string,
  patch: NewEventInput,
): Promise<Shipment | null> {
  await ensureSchema();
  const sql = db();
  const row = await shipmentRowByTracking(trackingId);
  if (!row) return null;
  await sql`
    UPDATE tracking_events
    SET stage = ${patch.stage}, title = ${patch.title}, location = ${patch.location},
        at = ${patch.at}, timestamp = ${patch.timestamp}
    WHERE id = ${eventId} AND shipment_id = ${row.id}
  `;
  await touch(row.id);
  const fresh = await shipmentRowByTracking(trackingId);
  return mapShipment(fresh!);
}

export async function deleteEvent(
  trackingId: string,
  eventId: string,
): Promise<Shipment | null> {
  await ensureSchema();
  const sql = db();
  const row = await shipmentRowByTracking(trackingId);
  if (!row) return null;
  await sql`DELETE FROM tracking_events WHERE id = ${eventId} AND shipment_id = ${row.id}`;
  await touch(row.id);
  const fresh = await shipmentRowByTracking(trackingId);
  return mapShipment(fresh!);
}

export async function reorderEvents(
  trackingId: string,
  orderedIds: string[],
): Promise<Shipment | null> {
  await ensureSchema();
  const sql = db();
  const row = await shipmentRowByTracking(trackingId);
  if (!row) return null;
  await Promise.all(
    orderedIds.map(
      (id, i) =>
        sql`UPDATE tracking_events SET position = ${i} WHERE id = ${id} AND shipment_id = ${row.id}`,
    ),
  );
  await touch(row.id);
  const fresh = await shipmentRowByTracking(trackingId);
  return mapShipment(fresh!);
}

export async function deleteShipment(trackingId: string): Promise<boolean> {
  await ensureSchema();
  const sql = db();
  const row = await shipmentRowByTracking(trackingId);
  if (!row) return false;
  await sql`DELETE FROM shipments WHERE id = ${row.id}`;
  return true;
}
