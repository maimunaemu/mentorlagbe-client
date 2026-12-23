import { DashboardRecords } from "@/components/dashboard/DashboardRecords";

export const metadata = {
  title: "User Management",
};

const fields = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role" },
  { key: "plan", label: "Plan" },
  { key: "createdAt", label: "Joined", format: "date" },
];

export default function AdminUsersPage() {
  return (
    <DashboardRecords
      title="User Management"
      description="View registered application profiles and their current roles."
      endpoint="/api/admin/users"
      collectionKey="users"
      fields={fields}
      paginated
      emptyTitle="No user profiles found"
      emptyDescription="Registered user profiles will appear here when the service provides them."
    />
  );
}
