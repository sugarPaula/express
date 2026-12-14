import type { Metadata } from "next";
import Card from "@/components/Card";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Help & support",
  description:
    "Answers on tracking, sending, pickups, insurance and business shipping — plus how to reach SwiftExpress support.",
  alternates: { canonical: "/help" },
};

export default function HelpPage() {
  return (
    <>
      <PageHead
        eyebrow="Support"
        title="How can we help?"
        desc="Find guidance for sending, receiving and managing deliveries."
      />
      <main className="wrap section">
        <div className="cards">
          <Card
            icon="⌖"
            title="Tracking and deliveries"
            desc="Tracking updates, delays and delivery options."
            href="/track"
          />
          <Card
            icon="✉"
            title="Sending and postage"
            desc="Postage, packaging and delivery services."
            href="/send"
          />
          <Card
            icon="⌂"
            title="Locations"
            desc="Service point and parcel locker information."
            href="/locations"
          />
          <Card
            icon="▤"
            title="Accounts"
            desc="Manage your online account and preferences."
            href="/help"
          />
        </div>

        <div className="panel" style={{ marginTop: 20 }}>
          <h2>Common questions</h2>
          <details style={{ padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
            <summary>Where can I find my tracking number?</summary>
            <p>
              Check your sender confirmation email, online order details or lodgement
              receipt.
            </p>
          </details>
          <details style={{ padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
            <summary>What if I missed a delivery?</summary>
            <p>
              Check the delivery card or notification for available redelivery and
              collection options.
            </p>
          </details>
          <details style={{ padding: "14px 0" }}>
            <summary>How do I estimate postage?</summary>
            <p>Use the Send page to select parcel size and destination.</p>
          </details>
        </div>
      </main>
    </>
  );
}
