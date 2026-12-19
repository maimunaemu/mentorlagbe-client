import { Logo } from "@/components/brand/Logo";

export default function Loading() {
  return (
    <main className="container-shell flex min-h-[65vh] items-center justify-center py-16">
      <div
        role="status"
        className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] px-6 py-5 shadow-card"
      >
        <Logo compact />
        <span className="size-5 animate-spin rounded-full border-2 border-[var(--brand-lilac)] border-t-[var(--brand-primary)]" />
        <span className="text-sm font-semibold text-[var(--muted)]">
          Loading MentorLagbe…
        </span>
      </div>
    </main>
  );
}
