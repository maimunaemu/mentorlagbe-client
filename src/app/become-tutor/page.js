import { Button } from "@/components/ui/Button";

export const metadata = { title: "Become a Tutor" };

export default function BecomeTutorPage() {
  return (
    <main className="bg-[var(--surface)] py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-primary)]">Tutor onboarding</p>
        <h1 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)] sm:text-5xl">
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
