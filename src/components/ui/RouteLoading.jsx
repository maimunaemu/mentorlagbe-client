export function RouteLoading({ label = "Loading MentorLagbe" }) {
  return <main className="container-shell flex min-h-[60vh] items-center justify-center py-16"><div role="status" className="w-full max-w-3xl animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-6"><div className="h-6 w-40 rounded bg-[var(--lavender)]" /><div className="mt-5 h-10 w-2/3 rounded bg-[var(--lavender)]" /><div className="mt-4 h-4 w-full rounded bg-[var(--lavender)]" /><span className="sr-only">{label}</span></div></main>;
}
