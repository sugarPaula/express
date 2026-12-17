import { NextResponse } from "next/server";
import { reorderEvents, hasDb } from "@/lib/db";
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
  let body: { orderedIds?: string[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!Array.isArray(body.orderedIds)) {
    return NextResponse.json({ error: "orderedIds required" }, { status: 400 });
  }
  try {
    const shipment = await reorderEvents(trackingId, body.orderedIds);
    if (!shipment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ shipment });
  } catch (e) {
    console.error("reorder failed", e);
    return NextResponse.json({ error: "Reorder failed" }, { status: 500 });
  }
}
