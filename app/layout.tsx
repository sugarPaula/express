import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SwiftExpress Delivery — Service Portal",
  description:
    "SwiftExpress Delivery — send parcels, track deliveries, find locations and manage service requests.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
