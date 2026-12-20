import { Suspense } from "react";
import { PaymentSuccess } from "@/components/payment/PaymentSuccess";

export const metadata = {
  title: "Payment Successful",
};

function PaymentFallback() {
  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-xl">
        <p role="status" className="text-center text-sm text-[var(--muted)]">Verifying your payment…</p>
      </div>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<PaymentFallback />}>
      <PaymentSuccess />
    </Suspense>
  );
}
