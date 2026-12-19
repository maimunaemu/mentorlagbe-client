import { DashboardRecords } from "@/components/dashboard/DashboardRecords";

export const metadata = {
  title: "My Tuitions",
};

const fields = [
  { key: "title", label: "Tuition" },
  { key: "subject", label: "Subject" },
  { key: "classLevel", label: "Class level" },
  { key: "approvalStatus", label: "Review status" },
  { key: "isActive", label: "Active" },
  { key: "createdAt", label: "Submitted", format: "date" },
];

export default function TutorTuitionsPage() {
  return (
    <DashboardRecords
      title="My Tuitions"
      description="See the tuition opportunities you have created and their review status."
      endpoint="/api/tuitions/my"
      collectionKey="tuitions"
      fields={fields}
      emptyTitle="No tuition posts yet"
      emptyDescription="Tuition posts you submit will appear here after they are saved."
      actionHref="/dashboard/tutor/post-tuition"
      actionLabel="Create a tuition post"
    />
  );
}
