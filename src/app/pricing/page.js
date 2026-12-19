import { Suspense } from "react";
import { PricingPlans } from "@/components/pricing/PricingPlans";

export const metadata = {
  title: "Pricing",
};

async function PricingPageContent({ searchParams }) {
  const params = await searchParams;
  const initialRole = ["student", "tutor"].includes(params?.role)
    ? params.role
    : "student";

  return <PricingPlans initialRole={initialRole} />;
}

function PricingFallback() {
  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-5xl">
        <div
          role="status"
          className="mx-auto max-w-3xl animate-pulse text-center"
        >
          <div className="mx-auto h-4 w-20 rounded bg-[var(--lavender)]" />
          <div className="mx-auto mt-4 h-10 max-w-xl rounded bg-[var(--lavender)]" />
          <div className="mx-auto mt-3 h-5 max-w-2xl rounded bg-[var(--lavender)]" />
        </div>
      </div>
    </main>
  );
}

export default function PricingPage({ searchParams }) {
  return (
    <Suspense fallback={<PricingFallback />}>
      <PricingPageContent searchParams={searchParams} />
    </Suspense>
  );
}
