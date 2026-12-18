import { NextResponse } from "next/server";
import { renameStatusGroup, deleteStatusGroup, hasDb } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

async function guard() {
  if (!hasDb()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ trackingId: string; name: string }> },
) {
  const blocked = await guard();
  if (blocked) return blocked;
  const { trackingId, name } = await params;
  let body: { name?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const newName = (body.name || "").trim();
  if (!newName) return NextResponse.json({ error: "New name is required" }, { status: 400 });
  try {
    const shipment = await renameStatusGroup(trackingId, decodeURIComponent(name), newName);
    if (!shipment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ shipment });
  } catch (e) {
    console.error("rename status failed", e);
    return NextResponse.json({ error: "Rename failed" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ trackingId: string; name: string }> },
) {
  const blocked = await guard();
  if (blocked) return blocked;
  const { trackingId, name } = await params;
  try {
    const shipment = await deleteStatusGroup(trackingId, decodeURIComponent(name));
    if (!shipment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ shipment });
  } catch (e) {
    console.error("delete status failed", e);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
