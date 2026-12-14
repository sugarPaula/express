import type { Metadata } from "next";
import Card from "@/components/Card";
import PageHead from "@/components/PageHead";
import SendEstimator from "@/components/SendEstimator";

export const metadata: Metadata = {
  title: "Send a parcel",
  description:
    "Get an instant postage estimate and choose Express, standard, international or business delivery with SwiftExpress Delivery.",
  alternates: { canonical: "/send" },
};

export default function SendPage() {
  return (
    <>
      <PageHead
        eyebrow="Send"
        title="Send a parcel"
        desc="Compare your options and prepare your parcel for delivery."
      />
      <main className="wrap section">
        <SendEstimator />
        <section className="section">
          <h2>Sending services</h2>
          <p className="sub">Pick the option that suits your delivery.</p>
          <div className="cards">
            <Card icon="⚡" title="Express post" desc="For time-sensitive deliveries." href="/help" />
            <Card icon="▣" title="Parcel post" desc="A convenient everyday option." href="/help" />
            <Card icon="✉" title="Letters" desc="Send letters and documents." href="/help" />
            <Card icon="🌏" title="International" desc="Send parcels overseas." href="/help" />
          </div>
        </section>
      </main>
    </>
  );
}
