import { requireAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";
import AdminDashboard from "./AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await requireAdmin();
  if (!session) {
    redirect("/login");
  }
  return <AdminDashboard />;
}
