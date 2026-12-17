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

// Top-level journey stages shown on the public tracking page.
export const TRACKING_STAGES = [
  { key: "received", label: "We've got it" },
  { key: "in_transit", label: "It's on its way" },
  { key: "delivered", label: "Delivered" },
] as const;

export type StageKey = (typeof TRACKING_STAGES)[number]["key"];

export const stageLabel: Record<StageKey, string> = {
  received: "We've got it",
  in_transit: "It's on its way",
  delivered: "Delivered",
};

export type TrackingEvent = {
  id: string;
  stage: StageKey;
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
  lastUpdate: string;
  status: ShipmentStatus;
  events: TrackingEvent[];
};

export type NewShipmentInput = {
  recipient: string;
  destination: string;
  service: string;
  status: ShipmentStatus;
};

export type NewEventInput = {
  stage: StageKey;
  title: string;
  location: string;
  at: string;
  timestamp: string;
};
