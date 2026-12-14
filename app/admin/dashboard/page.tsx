import type { Metadata } from "next";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin dashboard — SwiftExpress Delivery",
};

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
