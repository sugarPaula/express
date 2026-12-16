// Lightweight localStorage-backed store so the admin console and the public
// tracking page share the same shipments + tracking events within a browser.
// In the API phase this is replaced by NeonDB-backed persistence.

import { sampleShipments, type Shipment } from "./sampleData";

const KEY = "swiftexpress_shipments_v1";

export function loadShipments(): Shipment[] {
  if (typeof window === "undefined") return sampleShipments;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return sampleShipments;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) return parsed as Shipment[];
  } catch {
    /* ignore malformed storage */
  }
  return sampleShipments;
}

export function saveShipments(list: Shipment[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage may be unavailable (private mode / quota) */
  }
}

export function findShipment(list: Shipment[], code: string): Shipment | undefined {
  const c = code.trim().toLowerCase();
  if (!c) return undefined;
  return list.find((s) => s.trackingId.toLowerCase() === c);
}
