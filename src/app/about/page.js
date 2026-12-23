import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Primitives";

export const metadata = {
  title: "About MentorLagbe",
  description:
    "Learn how MentorLagbe helps students explore tuition opportunities and tutors share their teaching services.",
};

const principles = [
  {
    number: "01",
    title: "Useful information first",
    description:
      "Tuition posts bring together subject, class level, schedule, mode, location, and fee so people can compare the details.",
  },
  {
    number: "02",
    title: "A considered review step",
    description:
      "New tuition posts are reviewed before they are shown publicly in the marketplace.",
  },
  {
    number: "03",
    title: "Workspaces for each role",
    description:
      "Students, tutors, and administrators use role-specific dashboards for their account activity.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[var(--surface)] py-page sm:py-page-lg">
        <div className="container-shell">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
              About MentorLagbe
            </p>
            <h1 className="mt-4 text-page-title text-[var(--charcoal)]">
              A clearer way to find learning support
            </h1>
            <p className="mt-5 text-base leading-7 text-[var(--muted)]">
              MentorLagbe is a tuition and mentorship platform for learners
              exploring support and tutors sharing opportunities across
              Bangladesh. We focus on clear listings and useful next steps.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/tuitions">Browse tuitions</Button>
              <Button href="/sign-up?role=tutor" variant="secondary">
                Join as a tutor
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--background)] py-section sm:py-section-lg">
        <div className="container-shell">
          <SectionHeading
            eyebrow="What guides the experience"
            title="Make the important details easier to see"
            subtitle="The platform is designed to help people understand an opportunity before taking the next step."
            className="max-w-2xl"
          />
          <ol className="mt-9 grid gap-4 md:grid-cols-3">
            {principles.map((principle) => (
              <li
                key={principle.number}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-6 shadow-sm"
              >
                <span className="font-mono text-xs font-bold text-[var(--brand-primary)]">
                  {principle.number}
                </span>
                <h2 className="mt-4 text-lg font-bold text-[var(--charcoal)]">
                  {principle.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {principle.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#17113b] via-[var(--brand-plum)] to-indigo-900 py-12 text-white sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/4 size-64 rounded-full bg-amber-300/15 blur-3xl" />
        <div className="container-shell relative flex flex-col gap-5 rounded-3xl border border-white/15 bg-white/[0.06] p-6 shadow-[0_24px_70px_rgba(15,10,55,.25)] backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight">
              Ready to explore your next step?
            </h2>
            <p className="mt-2 text-sm leading-6 text-violet-100/80">
              Browse currently approved opportunities or create an account to
              get started.
            </p>
          </div>
          <Button
            href="/tuitions"
            className="bg-amber-300 !text-[#24164f] shadow-[0_10px_26px_rgba(251,191,36,.22)] hover:bg-amber-200"
          >
            Explore tuitions
          </Button>
        </div>
      </section>
    </main>
  );
}
