import { NextResponse } from "next/server";
import { addEvent, hasDb } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
import { fmtDateTime } from "@/lib/datetime";
import { TRACKING_STAGES, type NewEventInput, type StageKey } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const STAGE_KEYS = TRACKING_STAGES.map((s) => s.key) as readonly string[];

export function parseEvent(body: {
  stage?: string;
  title?: string;
  location?: string;
  at?: string;
  timestamp?: string;
}): NewEventInput | null {
  const title = (body.title || "").trim();
  if (!title) return null;
  const stage = (STAGE_KEYS.includes(body.stage || "") ? body.stage : "in_transit") as StageKey;
  const at = body.at || "";
  const timestamp =
    body.timestamp || (at ? fmtDateTime(new Date(at)) : fmtDateTime());
  return { stage, title, location: (body.location || "").trim(), at, timestamp };
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ trackingId: string }> },
) {
  if (!hasDb()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { trackingId } = await params;
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const ev = parseEvent(body);
  if (!ev) return NextResponse.json({ error: "Step title is required" }, { status: 400 });
  try {
    const shipment = await addEvent(trackingId, ev);
    if (!shipment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ shipment }, { status: 201 });
  } catch (e) {
    console.error("add event failed", e);
    return NextResponse.json({ error: "Failed to add step" }, { status: 500 });
  }
}
