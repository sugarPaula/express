import PageHead from "@/components/PageHead";
import LocationSearch from "@/components/LocationSearch";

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
