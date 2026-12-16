import type { Metadata } from "next";
import { Suspense } from "react";
import TrackExperience from "@/components/TrackExperience";

export const metadata: Metadata = {
  title: "Track your parcel",
  description:
    "Enter your SwiftExpress tracking number to see live delivery status from pickup to doorstep.",
  alternates: { canonical: "/track" },
};

export default function TrackPage() {
  return (
    <Suspense fallback={<main className="wrap section" />}>
      <TrackExperience />
    </Suspense>
  );
}
