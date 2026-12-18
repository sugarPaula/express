import { NextResponse } from "next/server";
import { addStatusGroup, hasDb } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ trackingId: string }> },
) {
  if (!hasDb()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { trackingId } = await params;
  let body: { name?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const name = (body.name || "").trim();
  if (!name) return NextResponse.json({ error: "Status name is required" }, { status: 400 });
  try {
    const shipment = await addStatusGroup(trackingId, name);
    if (!shipment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ shipment }, { status: 201 });
  } catch (e) {
    console.error("add status failed", e);
    return NextResponse.json({ error: "Failed to add status" }, { status: 500 });
  }
}
