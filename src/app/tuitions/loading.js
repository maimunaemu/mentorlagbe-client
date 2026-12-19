import { SkeletonCard } from "@/components/ui/Primitives";

export default function TuitionsLoading() {
  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell">
        <div aria-hidden="true" className="animate-pulse">
          <div className="h-4 w-40 rounded bg-[var(--brand-lilac)]" />
          <div className="mt-4 h-10 w-[min(100%,36rem)] rounded bg-[var(--lavender)]" />
          <div className="mt-3 h-5 w-[min(100%,40rem)] rounded bg-[var(--lavender)]" />
        </div>
        <div className="mt-8 h-36 animate-pulse rounded-panel border border-[var(--border)] bg-[var(--surface-card)]" />
        <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
