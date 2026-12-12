import Link from "next/link";
import { Suspense } from "react";
import { getFeaturedTuitions } from "@/lib/api";
import { TuitionCard } from "@/components/tuition/TuitionCard";

function TuitionSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-[390px] animate-pulse rounded-[24px] border border-[var(--border)] bg-white"
        >
          <div className="h-44 rounded-t-[24px] bg-[var(--lavender)]" />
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
      <div className="rounded-[28px] border border-[var(--border)] bg-white px-6 py-12 text-center">
        <p className="text-lg font-bold text-[var(--charcoal)]">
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
      <div className="rounded-[28px] border border-[var(--border)] bg-white px-6 py-12 text-center">
        <p className="text-lg font-bold text-[var(--charcoal)]">
          New tuition opportunities are being prepared
        </p>
        <p className="mx-auto mt-3 max-w-lg leading-7 text-[var(--muted)]">
          There are currently no approved and active tuition posts to feature.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {result.tuitions.map((tuition) => (
        <TuitionCard key={tuition.id} tuition={tuition} />
      ))}
    </div>
  );
}

export function FeaturedTuitions() {
  return (
    <section id="featured-tuitions" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
              Fresh opportunities
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)] sm:text-5xl">
              Featured tuitions
            </h2>
          </div>
          <Link
            href="/tuitions"
            className="inline-flex h-12 items-center justify-center rounded-full border border-[var(--border)] bg-white px-5 text-sm font-bold text-[var(--charcoal)] transition hover:border-[var(--brand-lilac)] hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
          >
            Browse all tuitions
          </Link>
        </div>

        <div className="mt-10">
          <Suspense fallback={<TuitionSkeleton />}>
            <TuitionList />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
