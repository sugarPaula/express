import { NextResponse } from "next/server";
import { updateStatus, deleteShipment, hasDb } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
import { SHIPMENT_STATUSES, type ShipmentStatus } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

async function guard() {
  if (!hasDb()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ trackingId: string }> },
) {
  const blocked = await guard();
  if (blocked) return blocked;
  const { trackingId } = await params;
  let body: { status?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!(SHIPMENT_STATUSES as readonly string[]).includes(body.status || "")) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  try {
    const shipment = await updateStatus(trackingId, body.status as ShipmentStatus);
    if (!shipment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ shipment });
  } catch (e) {
    console.error("update status failed", e);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ trackingId: string }> },
) {
  const blocked = await guard();
  if (blocked) return blocked;
  const { trackingId } = await params;
  try {
    const ok = await deleteShipment(trackingId);
    if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("delete shipment failed", e);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
