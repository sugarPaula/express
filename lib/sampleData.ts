// Admin console tab metadata. Domain types/constants now live in lib/types.ts
// and live data is served by the API (see lib/apiClient.ts).

export type AdminTab = "overview" | "shipments";

export const adminTabCopy: Record<AdminTab, { title: string; desc: string }> = {
  overview: { title: "Overview", desc: "A snapshot of activity in this portal." },
  shipments: { title: "Shipments", desc: "Review and manage parcel records." },
};
