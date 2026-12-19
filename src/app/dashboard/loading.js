export default function DashboardLoadingPage() {
  return (
    <main className="container-shell grid min-h-[65vh] gap-5 py-6 md:grid-cols-[16rem_1fr]">
      <div
        aria-hidden="true"
        className="hidden animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 md:block"
      >
        <div className="h-10 w-36 rounded bg-[var(--lavender)]" />
        <div className="mt-10 space-y-3">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="h-11 rounded-xl bg-[var(--lavender)]" />
          ))}
        </div>
      </div>
      <div
        role="status"
        aria-label="Loading dashboard"
        className="animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 sm:p-7"
      >
        <div className="h-5 w-36 rounded bg-[var(--lavender)]" />
        <div className="mt-4 h-9 w-64 max-w-full rounded bg-[var(--lavender)]" />
        <div className="mt-3 h-4 w-80 max-w-full rounded bg-[var(--lavender)]" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="h-36 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="h-4 w-3/4 rounded bg-[var(--lavender)]" />
              <div className="mt-5 h-8 w-1/2 rounded bg-[var(--lavender)]" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
