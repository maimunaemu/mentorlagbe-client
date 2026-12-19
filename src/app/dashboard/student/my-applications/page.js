import { DashboardRecords } from "@/components/dashboard/DashboardRecords";

export const metadata = {
  title: "My Applications",
};

const fields = [
  { key: "tuitionTitle", label: "Tuition" },
  { key: "subject", label: "Subject" },
  { key: "tutorName", label: "Tutor" },
  { key: "status", label: "Application status" },
  { key: "createdAt", label: "Submitted", format: "date" },
];

export default function StudentApplicationsPage() {
  return (
    <DashboardRecords
      title="My Applications"
      description="Review the tuition applications you have submitted and their latest status."
      endpoint="/api/applications/my"
      collectionKey="applications"
      fields={fields}
      emptyTitle="No applications yet"
      emptyDescription="When you apply for a tuition, its status will appear here."
      actionHref="/tuitions"
      actionLabel="Browse tuitions"
    />
  );
}
