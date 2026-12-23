import { DashboardRecords } from "@/components/dashboard/DashboardRecords";

export const metadata = {
  title: "Transactions",
};

const fields = [
  { key: "userEmail", label: "Account" },
  { key: "planName", label: "Plan" },
  { key: "amount", label: "Amount" },
  { key: "currency", label: "Currency" },
  { key: "paymentStatus", label: "Payment status" },
  { key: "paidAt", label: "Payment Date", format: "date" },
  { key: "transactionId", label: "Transaction ID" },
];

export default function AdminTransactionsPage() {
  return (
    <DashboardRecords
      title="Transactions"
      description="Review payment records reported by the payment service."
      endpoint="/api/admin/payments"
      collectionKey="payments"
      fields={fields}
      emptyTitle="No transaction records"
      emptyDescription="Payment records will appear here when the service provides them."
    />
  );
}
