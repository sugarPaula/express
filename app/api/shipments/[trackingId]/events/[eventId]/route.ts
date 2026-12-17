import { NextResponse } from "next/server";
import { updateEvent, deleteEvent, hasDb } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
import { parseEvent } from "../route";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

async function guard() {
  if (!hasDb()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ trackingId: string; eventId: string }> },
) {
  const blocked = await guard();
  if (blocked) return blocked;
  const { trackingId, eventId } = await params;
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const ev = parseEvent(body);
  if (!ev) return NextResponse.json({ error: "Step title is required" }, { status: 400 });
  try {
    const shipment = await updateEvent(trackingId, eventId, ev);
    if (!shipment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ shipment });
  } catch (e) {
    console.error("update event failed", e);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ trackingId: string; eventId: string }> },
) {
  const blocked = await guard();
  if (blocked) return blocked;
  const { trackingId, eventId } = await params;
  try {
    const shipment = await deleteEvent(trackingId, eventId);
    if (!shipment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ shipment });
  } catch (e) {
    console.error("delete event failed", e);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
