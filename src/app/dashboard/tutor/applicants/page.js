import { DashboardRecords } from "@/components/dashboard/DashboardRecords";

export const metadata = {
  title: "Applicants",
};

const fields = [
  { key: "tuitionTitle", label: "Tuition" },
  { key: "studentName", label: "Student" },
  { key: "studentEmail", label: "Student email" },
  { key: "status", label: "Application status" },
  { key: "createdAt", label: "Applied", format: "date" },
];

export default function TutorApplicantsPage() {
  return (
    <DashboardRecords
      title="Applicants"
      description="Review students who have applied to your tuition posts."
      endpoint="/api/applications/tutor"
      collectionKey="applications"
      fields={fields}
      emptyTitle="No applicants yet"
      emptyDescription="Applications submitted to your tuition posts will appear here."
    />
  );
}
