import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin sign in — SwiftExpress Delivery",
};

export default function AdminLoginPage() {
  return <LoginForm />;
}
