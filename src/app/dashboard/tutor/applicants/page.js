import { Suspense } from "react";
import { TutorApplicants } from "@/components/dashboard/TutorApplicants";
import { SkeletonTable } from "@/components/ui/Primitives";

export const metadata = {
  title: "Applicants",
};

function ApplicantsFallback() {
  return (
    <section className="min-w-0 space-y-5" role="status" aria-label="Loading applicants">
      <div className="h-28 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5">
        <div className="h-4 w-32 rounded bg-[var(--lavender)]" />
        <div className="mt-3 h-6 w-48 rounded bg-[var(--lavender)]" />
      </div>
      <SkeletonTable rows={5} columns={6} />
    </section>
  );
}

export default function TutorApplicantsPage() {
  return (
    <Suspense fallback={<ApplicantsFallback />}>
      <TutorApplicants />
    </Suspense>
  );
}
