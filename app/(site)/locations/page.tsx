import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import LocationSearch from "@/components/LocationSearch";

export const metadata: Metadata = {
  title: "Find a location",
  description:
    "Search for SwiftExpress service points, parcel lockers and drop-off locations near you.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <PageHead
        eyebrow="Locations"
        title="Find a service point"
        desc="Search for a service point, parcel locker or posting box."
      />
      <main className="wrap section">
        <LocationSearch />
      </main>
    </>
  );
}
