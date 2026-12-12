import { getTuitions } from "@/lib/api";
import { TuitionCard } from "@/components/tuition/TuitionCard";
import { Suspense } from "react";

export const metadata = {
  title: "Browse Tuitions",
};

async function TuitionResults({ searchParams }) {
  const params = await searchParams;
  const subject = typeof params?.subject === "string" ? params.subject : "";
  const result = await getTuitions(subject);

  return (
    <main className="bg-[var(--surface)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
          Tuition marketplace
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)] sm:text-5xl">
          Browse tuitions
        </h1>
        {subject && (
          <p className="mt-4 text-[var(--muted)]">Showing results for {subject}</p>
        )}

        {result.status === "error" ? (
          <div className="mt-10 rounded-[28px] border border-[var(--border)] bg-white px-6 py-12 text-center">
            <p className="text-lg font-bold text-[var(--charcoal)]">Tuition listings are temporarily unavailable</p>
            <p className="mt-3 text-[var(--muted)]">Please check the connection and try again shortly.</p>
          </div>
        ) : result.tuitions.length === 0 ? (
          <div className="mt-10 rounded-[28px] border border-[var(--border)] bg-white px-6 py-12 text-center">
            <p className="text-lg font-bold text-[var(--charcoal)]">No approved tuition posts are available yet</p>
            <p className="mt-3 text-[var(--muted)]">New opportunities will appear here when tutors publish and receive approval.</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {result.tuitions.map((tuition) => (
              <TuitionCard key={tuition.id} tuition={tuition} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default function TuitionsPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <main className="bg-[var(--surface)] py-16 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="h-5 w-40 rounded bg-[var(--lavender)]" />
            <div className="mt-5 h-12 w-80 max-w-full rounded bg-[var(--lavender)]" />
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-[390px] animate-pulse rounded-[24px] border border-[var(--border)] bg-white" />
              ))}
            </div>
          </div>
        </main>
      }
    >
      <TuitionResults searchParams={searchParams} />
    </Suspense>
  );
}
