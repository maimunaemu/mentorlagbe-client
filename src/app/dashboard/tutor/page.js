import { DashboardOverview } from "@/components/dashboard/DashboardOverview";

export const metadata = {
  title: "Tutor Dashboard",
};

export default function TutorDashboardPage() {
  return <DashboardOverview role="tutor" />;
}
