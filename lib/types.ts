// Shared domain types + constants for shipments and tracking.

export const SHIPMENT_STATUSES = [
  "Awaiting pickup",
  "In transit",
  "Out for delivery",
  "Delivered",
  "Delayed",
] as const;

export type ShipmentStatus = (typeof SHIPMENT_STATUSES)[number];

// Tone suffix used for status badge / select colouring (see .stone-* in globals.css).
export const statusTone: Record<ShipmentStatus, string> = {
  "Awaiting pickup": "pickup",
  "In transit": "transit",
  "Out for delivery": "delivery",
  Delivered: "delivered",
  Delayed: "delayed",
};

// Suggested status-group labels for tracking steps. Admins can also type their own.
export const DEFAULT_STAGES = ["We've got it", "It's on its way", "Delivered"];

// Palette (stone-* class suffixes) cycled across a shipment's status groups.
const STAGE_TONES = ["transit", "delivery", "pickup", "delayed", "delivered"];

// Distinct status groups in the order their steps first appear.
export function orderedStages(events: { stage: string }[]): string[] {
  const seen: string[] = [];
  for (const e of events) if (!seen.includes(e.stage)) seen.push(e.stage);
  return seen;
}

export function stageTone(stage: string, groups: string[]): string {
  const i = groups.indexOf(stage);
  return STAGE_TONES[(i < 0 ? 0 : i) % STAGE_TONES.length];
}

export type TrackingEvent = {
  id: string;
  stage: string; // status group, e.g. "It's on its way" (free-form)
  title: string;
  location: string;
  timestamp: string; // display string, e.g. "Tue 16 Dec, 7.05am"
  at?: string; // machine datetime for the picker, e.g. "2026-12-16T07:05"
};

export type Shipment = {
  trackingId: string;
  recipient: string;
  destination: string;
  service: string;
  weight: string;
  lastUpdate: string;
  status: ShipmentStatus;
  statuses: string[]; // ordered status groups (may be empty / have no steps yet)
  events: TrackingEvent[];
};

export type NewShipmentInput = {
  recipient: string;
  destination: string;
  service: string;
  weight: string;
  status: ShipmentStatus;
};

export type NewEventInput = {
  stage: string;
  title: string;
  location: string;
  at: string;
  timestamp: string;
};
