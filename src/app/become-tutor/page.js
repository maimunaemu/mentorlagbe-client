import { Button } from "@/components/ui/Button";

export const metadata = { title: "Become a Tutor" };

export default function BecomeTutorPage() {
  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">Tutor onboarding</p>
        <h1 className="mt-4 text-page-title text-[var(--charcoal)]">
          Tutor registration is coming soon
        </h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-[var(--muted)]">
          Account creation and tutor verification will be available once authentication onboarding is implemented.
        </p>
        <div className="mt-8">
          <Button href="/tuitions" variant="secondary">Browse tuitions</Button>
        </div>
      </div>
    </main>
  );
}
