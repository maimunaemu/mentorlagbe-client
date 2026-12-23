import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getTuition } from "@/lib/api";
import { TuitionApplicationForm } from "@/components/tuition/TuitionApplicationForm";
import { BookmarkButton } from "@/components/tuition/BookmarkButton";
import { TuitionBanner } from "@/components/tuition/TuitionBanner";

async function TuitionDetails({ params }) {
  const { id } = await params;
  const tuition = await getTuition(id);
  if (!tuition) notFound();

  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-4xl">
        <article className="overflow-hidden rounded-panel border border-[var(--border)] bg-[var(--surface-card)]">
          <TuitionBanner subject={tuition.subject} image={tuition.bannerImage} />
          <div className="p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
              {tuition.subject}
            </p>
            <h1 className="mt-4 text-page-title text-[var(--charcoal)]">
              {tuition.title}
            </h1>
            <div className="mt-5">
              <BookmarkButton tuitionId={String(tuition.id || id)} showLabel />
            </div>
            <p className="mt-5 text-base leading-7 text-[var(--muted)]">{tuition.description}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Level", tuition.classLevel],
                ["Mode", tuition.mode],
                ["Location", tuition.location || "Not specified"],
                [
                  "Monthly fee",
                  typeof tuition.monthlyFee === "number"
                    ? `৳${tuition.monthlyFee.toLocaleString("en-BD")}`
                    : "Not listed",
                ],
                ["Days per week", tuition.daysPerWeek],
                ["Tutor", tuition.tutorName || "Not listed"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">{label}</dt>
                  <dd className="mt-2 font-bold text-[var(--charcoal)]">{value || "Not listed"}</dd>
                </div>
              ))}
            </dl>
            <TuitionApplicationForm tuitionId={String(tuition.id || id)} />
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
        <main className="bg-[var(--surface)] py-page sm:py-page-lg">
          <div className="container-shell max-w-4xl">
            <div className="h-[620px] animate-pulse rounded-panel border border-[var(--border)] bg-[var(--surface-card)]" />
          </div>
        </main>
      }
    >
      <TuitionDetails params={params} />
    </Suspense>
  );
}
