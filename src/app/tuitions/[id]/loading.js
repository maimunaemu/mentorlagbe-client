export default function TuitionDetailLoading() {
  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-5xl">
        <div
          role="status"
          aria-label="Loading tuition details"
          className="animate-pulse overflow-hidden rounded-panel border border-[var(--border)] bg-[var(--surface-card)]"
        >
          <div className="aspect-[16/7] bg-[var(--lavender)]" />
          <div className="space-y-5 p-6 sm:p-10">
            <div className="h-4 w-32 rounded bg-[var(--lavender)]" />
            <div className="h-10 w-2/3 max-w-full rounded bg-[var(--lavender)]" />
            <div className="h-20 rounded bg-[var(--lavender)]" />
            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="h-16 rounded-xl bg-[var(--lavender)]" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
