import { DashboardOverview } from "@/components/dashboard/DashboardOverview";

export const metadata = {
  title: "Student Dashboard",
};

export default function StudentDashboardPage() {
  return <DashboardOverview role="student" />;
}
