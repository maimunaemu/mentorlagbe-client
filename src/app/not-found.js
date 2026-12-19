import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <main className="container-shell flex min-h-[65vh] items-center justify-center py-16">
      <section className="w-full max-w-xl rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-6 text-center shadow-card sm:p-10">
        <div className="flex justify-center">
          <Logo />
        </div>
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
          404 · Page not found
        </p>
        <h1 className="mt-3 text-section-title text-[var(--charcoal)]">
          This learning path doesn’t exist
        </h1>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
          The link may be outdated, or the page may have moved.
        </p>
        <div className="mt-6">
          <Button href="/">Back to Home</Button>
        </div>
      </section>
    </main>
  );
}
