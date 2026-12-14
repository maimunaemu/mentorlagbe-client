import { Button } from "@/components/ui/Button";

export const metadata = { title: "Sign In" };

export default function SignInPage() {
  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">Account access</p>
        <h1 className="mt-4 text-page-title text-[var(--charcoal)]">
          Sign-in is coming soon
        </h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-[var(--muted)]">
          Authentication is ready in the platform architecture, and its account interface is pending implementation.
        </p>
        <div className="mt-8">
          <Button href="/tuitions" variant="secondary">Browse tuitions</Button>
        </div>
      </div>
    </main>
  );
}
