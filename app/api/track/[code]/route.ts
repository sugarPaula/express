import { NextResponse } from "next/server";
import { getShipment, hasDb } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ code: string }> },
) {
  if (!hasDb()) {
    return NextResponse.json({ error: "Tracking is not configured yet." }, { status: 503 });
  }
  const { code } = await params;
  try {
    const shipment = await getShipment(code);
    if (!shipment) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ shipment });
  } catch (e) {
    console.error("track lookup failed", e);
    return NextResponse.json({ error: "Lookup failed" }, { status: 500 });
  }
}
