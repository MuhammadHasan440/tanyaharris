import { redirect } from "next/navigation";
import { verifyAdminSession } from "@/lib/auth/adminSession";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await verifyAdminSession();
  if (!admin) {
    redirect("/admin/login");
  }

  return <AdminDashboard admin={admin} />;
}
