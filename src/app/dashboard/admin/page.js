import { DashboardOverview } from "@/components/dashboard/DashboardOverview";

export const metadata = {
  title: "Admin Dashboard",
};

export default function AdminDashboardPage() {
  return <DashboardOverview role="admin" />;
}
