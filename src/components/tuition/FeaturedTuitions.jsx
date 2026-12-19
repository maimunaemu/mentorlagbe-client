import { Suspense } from "react";
import { getFeaturedTuitions } from "@/lib/api";
import { TuitionCard } from "@/components/tuition/TuitionCard";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { Button } from "@/components/ui/Button";

function TuitionSkeleton() {
  return (
    <div className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-[430px] animate-pulse rounded-card border border-[var(--border)] bg-[var(--surface-card)]"
        >
          <div className="h-40 rounded-t-[24px] bg-[var(--lavender)]" />
          <div className="m-5 h-5 w-3/4 rounded bg-[var(--lavender)]" />
          <div className="mx-5 h-3 w-1/2 rounded bg-[var(--lavender)]" />
        </div>
      ))}
    </div>
  );
}

async function TuitionList() {
  const result = await getFeaturedTuitions();

  if (result.status === "error") {
    return (
      <div className="rounded-panel border border-[var(--border)] bg-[var(--surface-card)] px-6 py-12 text-center">
        <p className="text-base font-semibold text-[var(--charcoal)]">
          Tuition listings are temporarily unavailable
        </p>
        <p className="mx-auto mt-3 max-w-lg leading-7 text-[var(--muted)]">
          We could not reach the MentorLagbe API. Please check again shortly.
        </p>
      </div>
    );
  }

  if (result.tuitions.length === 0) {
    return (
      <div className="rounded-panel border border-[var(--border)] bg-[var(--surface-card)] px-6 py-12 text-center">
        <p className="text-base font-semibold text-[var(--charcoal)]">
          New tuition opportunities are being prepared
        </p>
        <p className="mx-auto mt-3 max-w-lg leading-7 text-[var(--muted)]">
          There are currently no approved and active tuition posts to feature.
        </p>
      </div>
    );
  }

  return (
    <ScrollReveal
      as="div"
      stagger
      className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      {result.tuitions.map((tuition) => (
        <TuitionCard key={tuition.id} tuition={tuition} />
      ))}
    </ScrollReveal>
  );
}

export function FeaturedTuitions() {
  return (
    <ScrollReveal
      as="section"
      id="featured-tuitions"
      className="bg-[var(--surface-card)] py-section sm:py-section-lg"
    >
      <div className="container-shell">
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
              Fresh opportunities
            </p>
            <h2 className="mt-4 text-section-title text-[var(--charcoal)]">
              Featured tuitions
            </h2>
          </div>
          <Button href="/tuitions" variant="secondary">
            Browse all tuitions
          </Button>
        </div>

        <div className="mt-10">
          <Suspense fallback={<TuitionSkeleton />}>
            <TuitionList />
          </Suspense>
        </div>
      </div>
    </ScrollReveal>
  );
}
