import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Pricing",
};

export default function PricingPage() {
  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-[1000px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">Pricing</p>
          <h1 className="mt-4 text-page-title text-[var(--charcoal)]">
            Flexible plans for learning and teaching
          </h1>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {[
            { name: "Student Pro", price: "$10", description: "Focused tools and support for learners." },
            { name: "Tutor Pro", price: "$15", description: "A stronger presence for tutors building opportunities." },
          ].map((plan) => (
            <article key={plan.name} className="rounded-panel border border-[var(--border)] bg-white p-8">
              <p className="text-sm font-bold text-[var(--brand-primary)]">{plan.name}</p>
              <p className="mt-5 text-4xl font-bold tracking-[-0.04em] text-[var(--charcoal)]">{plan.price}</p>
              <p className="mt-5 leading-7 text-[var(--muted)]">{plan.description}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-[var(--muted)]">
          Payment processing and plan activation are not yet implemented.
        </p>
        <div className="mt-6 text-center">
          <Button href="/tuitions" variant="secondary">Browse tuitions</Button>
        </div>
      </div>
    </main>
  );
}
