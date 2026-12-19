import { DashboardRecords } from "@/components/dashboard/DashboardRecords";

export const metadata = {
  title: "Transactions",
};

const fields = [
  { key: "userEmail", label: "Account" },
  { key: "plan", label: "Plan" },
  { key: "amountMinor", label: "Amount (minor units)" },
  { key: "currency", label: "Currency" },
  { key: "status", label: "Payment status" },
  { key: "createdAt", label: "Date", format: "date" },
];

export default function AdminTransactionsPage() {
  return (
    <DashboardRecords
      title="Transactions"
      description="Review payment records reported by the payment service."
      endpoint="/api/admin/transactions"
      collectionKey="transactions"
      fields={fields}
      emptyTitle="No transaction records"
      emptyDescription="Payment records will appear here when the service provides them."
    />
  );
}
