import { NextResponse } from "next/server";
import { createShipment, listShipments, hasDb } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
import { fmtDateTime, toInputValue } from "@/lib/datetime";
import { SHIPMENT_STATUSES, type ShipmentStatus } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function noDb() {
  return NextResponse.json({ error: "Database not configured" }, { status: 503 });
}

export async function GET() {
  if (!hasDb()) return noDb();
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const shipments = await listShipments();
    return NextResponse.json({ shipments });
  } catch (e) {
    console.error("list shipments failed", e);
    return NextResponse.json({ error: "Failed to load shipments" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!hasDb()) return noDb();
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let body: {
    recipient?: string;
    destination?: string;
    service?: string;
    weight?: string;
    status?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const destination = (body.destination || "").trim();
  if (!destination) {
    return NextResponse.json({ error: "Destination is required" }, { status: 400 });
  }
  const status = (SHIPMENT_STATUSES as readonly string[]).includes(body.status || "")
    ? (body.status as ShipmentStatus)
    : "Awaiting pickup";

  try {
    const shipment = await createShipment(
      {
        recipient: (body.recipient || "").trim(),
        destination,
        service: body.service || "Standard",
        weight: (body.weight || "").trim(),
        status,
      },
      {
        stage: "We've got it",
        title: "Shipment booked",
        location: destination,
        at: toInputValue(),
        timestamp: fmtDateTime(),
      },
    );
    return NextResponse.json({ shipment }, { status: 201 });
  } catch (e) {
    console.error("create shipment failed", e);
    return NextResponse.json({ error: "Failed to create shipment" }, { status: 500 });
  }
}
