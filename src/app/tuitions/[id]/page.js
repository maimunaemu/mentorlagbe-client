import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getTuition } from "@/lib/api";
import { Button } from "@/components/ui/Button";

async function TuitionDetails({ params }) {
  const { id } = await params;
  const tuition = await getTuition(id);
  if (!tuition) notFound();

  return (
    <main className="bg-[var(--surface)] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <article className="overflow-hidden rounded-[32px] border border-[var(--border)] bg-white">
          <div className="h-56 bg-[var(--lavender)]" />
          <div className="p-6 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
              {tuition.subject}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)]">
              {tuition.title}
            </h1>
            <p className="mt-5 leading-8 text-[var(--muted)]">{tuition.description}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Level", tuition.classLevel],
                ["Mode", tuition.mode],
                ["Location", tuition.location || "Not specified"],
                ["Monthly fee", typeof tuition.monthlyFee === "number" ? `$${tuition.monthlyFee}` : "Not listed"],
                ["Days per week", tuition.daysPerWeek],
                ["Tutor", tuition.tutorName || "Not listed"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-[var(--border)] p-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">{label}</dt>
                  <dd className="mt-2 font-bold text-[var(--charcoal)]">{value || "Not listed"}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <Button href="/sign-in" size="lg">Sign in to apply</Button>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}

export default function TuitionDetailsPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="bg-[var(--surface)] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="h-[620px] animate-pulse rounded-[32px] border border-[var(--border)] bg-white" />
          </div>
        </main>
      }
    >
      <TuitionDetails params={params} />
    </Suspense>
  );
}
