import { Suspense } from "react";
import {
  DashboardLoading,
  DashboardShell,
} from "@/components/dashboard/DashboardShell";

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
