import PageHead from "@/components/PageHead";
import TrackForm from "@/components/TrackForm";

export default function TrackPage() {
  return (
    <>
      <PageHead
        eyebrow="Track"
        title="Track your parcel"
        desc="Enter your tracking number to check its latest status."
      />
      <main className="wrap section">
        <div className="panel">
          <h2>Where is your item?</h2>
          <p className="sub">
            Your tracking number can be found in your lodgement receipt or sender
            confirmation email.
          </p>
          <TrackForm placeholder="Enter tracking number" buttonLabel="Track item" />
        </div>
      </main>
    </>
  );
}
