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

export const sampleShipments: Shipment[] = [
  {
    trackingId: "SX100045672",
    recipient: "Adaeze Okoro",
    destination: "Lagos, NG",
    service: "Express",
    lastUpdate: "15 Dec 2026",
    status: "In transit",
    events: [
      { id: "s672-1", stage: "received", title: "Received by our network", location: "IKEJA, LAGOS (NG)", timestamp: "Mon 15 Dec, 9.12am", at: "2026-12-15T09:12" },
      { id: "s672-2", stage: "in_transit", title: "Item processed at sorting facility", location: "LAGOS SORT CENTRE (NG)", timestamp: "Mon 15 Dec, 2.40pm", at: "2026-12-15T14:40" },
      { id: "s672-3", stage: "in_transit", title: "In transit to delivery hub", location: "LAGOS (NG)", timestamp: "Tue 16 Dec, 7.05am", at: "2026-12-16T07:05" },
    ],
  },
  {
    trackingId: "SX100045673",
    recipient: "James Bello",
    destination: "London, UK",
    service: "Standard",
    lastUpdate: "14 Dec 2026",
    status: "Awaiting pickup",
    events: [
      { id: "s673-1", stage: "received", title: "Shipment booked", location: "ABUJA (NG)", timestamp: "Sun 14 Dec, 4.30pm", at: "2026-12-14T16:30" },
    ],
  },
  {
    trackingId: "SX100045674",
    recipient: "Ngozi Eze",
    destination: "Abuja, NG",
    service: "Express",
    lastUpdate: "11 Dec 2026",
    status: "Delivered",
    events: [
      { id: "s674-1", stage: "received", title: "Received by our network", location: "IKEJA, LAGOS (NG)", timestamp: "Wed 9 Dec, 10.20am", at: "2026-12-09T10:20" },
      { id: "s674-2", stage: "in_transit", title: "Item processed at sorting facility", location: "LAGOS SORT CENTRE (NG)", timestamp: "Wed 9 Dec, 6.10pm", at: "2026-12-09T18:10" },
      { id: "s674-3", stage: "in_transit", title: "Departed facility", location: "LAGOS (NG)", timestamp: "Thu 10 Dec, 5.02am", at: "2026-12-10T05:02" },
      { id: "s674-4", stage: "in_transit", title: "Arrived at delivery facility", location: "ABUJA (NG)", timestamp: "Fri 11 Dec, 8.15am", at: "2026-12-11T08:15" },
      { id: "s674-5", stage: "in_transit", title: "Out for delivery", location: "ABUJA (NG)", timestamp: "Fri 11 Dec, 9.40am", at: "2026-12-11T09:40" },
      { id: "s674-6", stage: "delivered", title: "Delivered", location: "ABUJA (NG)", timestamp: "Fri 11 Dec, 1.47pm", at: "2026-12-11T13:47" },
    ],
  },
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
