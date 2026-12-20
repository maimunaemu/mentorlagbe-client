import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Payment Cancelled",
};

export default function PaymentCancelPage() {
  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-xl">
        <section className="rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-6 text-center shadow-sm sm:p-10">
          <h1 className="font-heading text-2xl font-bold text-[var(--charcoal)]">Payment cancelled</h1>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            No payment was taken and your plan remains unchanged. You can try again whenever you&apos;re ready.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button href="/pricing">Back to Pricing</Button>
            <Button href="/dashboard" variant="secondary">Go to Dashboard</Button>
          </div>
          <p className="mt-4 text-sm">
            <Link href="/" className="font-semibold text-[var(--brand-primary)] underline underline-offset-4">
              Back to Home
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
