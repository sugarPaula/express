// Client-side helpers for the shipments/tracking API.
import type {
  Shipment,
  NewShipmentInput,
  NewEventInput,
  ShipmentStatus,
} from "./types";

async function parse(res: Response) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

const jsonHeaders = { "Content-Type": "application/json" };

export async function apiTrack(code: string): Promise<Shipment | null> {
  const res = await fetch(`/api/track/${encodeURIComponent(code)}`, { cache: "no-store" });
  if (res.status === 404) return null;
  const data = await parse(res);
  return data.shipment as Shipment;
}

export async function apiListShipments(): Promise<Shipment[]> {
  const data = await parse(await fetch("/api/shipments", { cache: "no-store" }));
  return data.shipments as Shipment[];
}

export async function apiCreateShipment(input: NewShipmentInput): Promise<Shipment> {
  const data = await parse(
    await fetch("/api/shipments", {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify(input),
    }),
  );
  return data.shipment as Shipment;
}

export async function apiDeleteShipment(trackingId: string): Promise<void> {
  await parse(
    await fetch(`/api/shipments/${encodeURIComponent(trackingId)}`, { method: "DELETE" }),
  );
}

export async function apiUpdateStatus(
  trackingId: string,
  status: ShipmentStatus,
): Promise<Shipment> {
  const data = await parse(
    await fetch(`/api/shipments/${encodeURIComponent(trackingId)}`, {
      method: "PATCH",
      headers: jsonHeaders,
      body: JSON.stringify({ status }),
    }),
  );
  return data.shipment as Shipment;
}

export async function apiAddStatus(trackingId: string, name: string): Promise<Shipment> {
  const data = await parse(
    await fetch(`/api/shipments/${encodeURIComponent(trackingId)}/statuses`, {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify({ name }),
    }),
  );
  return data.shipment as Shipment;
}

export async function apiRenameStatus(
  trackingId: string,
  name: string,
  newName: string,
): Promise<Shipment> {
  const data = await parse(
    await fetch(
      `/api/shipments/${encodeURIComponent(trackingId)}/statuses/${encodeURIComponent(name)}`,
      { method: "PATCH", headers: jsonHeaders, body: JSON.stringify({ name: newName }) },
    ),
  );
  return data.shipment as Shipment;
}

export async function apiDeleteStatus(trackingId: string, name: string): Promise<Shipment> {
  const data = await parse(
    await fetch(
      `/api/shipments/${encodeURIComponent(trackingId)}/statuses/${encodeURIComponent(name)}`,
      { method: "DELETE" },
    ),
  );
  return data.shipment as Shipment;
}

export async function apiAddEvent(
  trackingId: string,
  ev: NewEventInput,
): Promise<Shipment> {
  const data = await parse(
    await fetch(`/api/shipments/${encodeURIComponent(trackingId)}/events`, {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify(ev),
    }),
  );
  return data.shipment as Shipment;
}

export async function apiUpdateEvent(
  trackingId: string,
  eventId: string,
  ev: NewEventInput,
): Promise<Shipment> {
  const data = await parse(
    await fetch(
      `/api/shipments/${encodeURIComponent(trackingId)}/events/${encodeURIComponent(eventId)}`,
      { method: "PATCH", headers: jsonHeaders, body: JSON.stringify(ev) },
    ),
  );
  return data.shipment as Shipment;
}

export async function apiDeleteEvent(
  trackingId: string,
  eventId: string,
): Promise<Shipment> {
  const data = await parse(
    await fetch(
      `/api/shipments/${encodeURIComponent(trackingId)}/events/${encodeURIComponent(eventId)}`,
      { method: "DELETE" },
    ),
  );
  return data.shipment as Shipment;
}

export async function apiReorderEvents(
  trackingId: string,
  orderedIds: string[],
): Promise<Shipment> {
  const data = await parse(
    await fetch(`/api/shipments/${encodeURIComponent(trackingId)}/events/reorder`, {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify({ orderedIds }),
    }),
  );
  return data.shipment as Shipment;
}

export async function apiLogin(email: string, password: string): Promise<void> {
  await parse(
    await fetch("/api/admin/login", {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify({ email, password }),
    }),
  );
}

export async function apiLogout(): Promise<void> {
  await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
}
