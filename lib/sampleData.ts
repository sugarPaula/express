// Illustrative sample data for the admin console UI.
// Replaced by live NeonDB-backed data in the API phase.

export type Shipment = {
  trackingId: string;
  destination: string;
  lastUpdate: string;
  status: string;
};

export const sampleShipments: Shipment[] = [
  { trackingId: "33X100045672", destination: "Sydney NSW", lastUpdate: "In transit", status: "Moving" },
  { trackingId: "33X100045673", destination: "Melbourne VIC", lastUpdate: "Ready for collection", status: "Awaiting pickup" },
  { trackingId: "33X100045674", destination: "Brisbane QLD", lastUpdate: "Delivered", status: "Complete" },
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

export type AdminTab = "overview" | "shipments" | "customers" | "reports";

export const adminTabCopy: Record<AdminTab, { title: string; desc: string }> = {
  overview: { title: "Overview", desc: "A snapshot of activity in this demo portal." },
  shipments: { title: "Shipments", desc: "Review and monitor sample parcel records." },
  customers: {
    title: "Customers",
    desc: "Customer management area — connect your customer database to enable real records.",
  },
  reports: {
    title: "Reports",
    desc: "Reporting workspace — connect analytics data to display live operational reports.",
  },
};
