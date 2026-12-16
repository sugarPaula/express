// Illustrative sample data for the admin console UI.
// Replaced by live NeonDB-backed data in the API phase.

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

export type Shipment = {
  trackingId: string;
  recipient: string;
  destination: string;
  service: string;
  lastUpdate: string;
  status: ShipmentStatus;
};

export const sampleShipments: Shipment[] = [
  { trackingId: "SX100045672", recipient: "Adaeze Okoro", destination: "Lagos, NG", service: "Express", lastUpdate: "15 Dec 2026", status: "In transit" },
  { trackingId: "SX100045673", recipient: "James Bello", destination: "London, UK", service: "Standard", lastUpdate: "14 Dec 2026", status: "Awaiting pickup" },
  { trackingId: "SX100045674", recipient: "Ngozi Eze", destination: "Abuja, NG", service: "Express", lastUpdate: "13 Dec 2026", status: "Delivered" },
];

export type Stat = {
  label: string;
  value: string;
  note: string;
  noteIsStatus?: boolean;
};

export const sampleStats: Stat[] = [
  { label: "Parcels in transit", value: "1,284", note: "+8.2% this week", noteIsStatus: true },
  { label: "Awaiting collection", value: "236", note: "Across locations" },
  { label: "Open support cases", value: "42", note: "Demo records" },
];

export type AdminTab = "overview" | "shipments";

export const adminTabCopy: Record<AdminTab, { title: string; desc: string }> = {
  overview: { title: "Overview", desc: "A snapshot of activity in this demo portal." },
  shipments: { title: "Shipments", desc: "Review and monitor sample parcel records." },
};
