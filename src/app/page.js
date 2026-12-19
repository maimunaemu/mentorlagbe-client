import Image from "next/image";
import Link from "next/link";
import { FeaturedTuitions } from "@/components/tuition/FeaturedTuitions";
import { HomeSearchPanel } from "@/components/home/HomeSearchPanel";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Button } from "@/components/ui/Button";
import { Badge, SectionHeading } from "@/components/ui/Primitives";

const subjects = [
  {
    name: "Mathematics",
    shortName: "Math",
    code: "MATH",
    description: "Build problem-solving confidence, one concept at a time.",
    className: "md:col-span-2 md:row-span-2",
    tone: "bg-[var(--brand-plum)] text-white",
  },
  {
    name: "Physics",
    code: "PHYS",
    description: "Connect equations with the world around you.",
    className: "md:col-span-2",
    tone: "bg-[var(--lavender)] text-[var(--charcoal)]",
  },
  {
    name: "Programming",
    code: "CODE",
    description: "Learn by making useful things.",
    className: "md:col-span-1",
    tone: "bg-[var(--accent-gold-soft)] text-[var(--charcoal)]",
  },
  {
    name: "IELTS",
    code: "IELTS",
    description: "Prepare with a focused study plan.",
    className: "md:col-span-1",
    tone: "bg-[var(--surface-card)] text-[var(--charcoal)]",
  },
  {
    name: "Chemistry",
    code: "CHEM",
    description: "Make the details easier to understand.",
    className: "md:col-span-2",
    tone: "bg-[var(--surface-card)] text-[var(--charcoal)]",
  },
  {
    name: "Accounting",
    code: "ACCT",
    description: "Practice with clear, step-by-step guidance.",
    className: "md:col-span-2",
    tone: "bg-[var(--lavender)] text-[var(--charcoal)]",
  },
];

const trustPoints = [
  ["Admin-reviewed listings", "Tuition posts are reviewed before appearing publicly."],
  ["Clear expectations", "Compare subject, level, mode, fee, and schedule details."],
  ["Role-based workspaces", "Students, tutors, and admins see relevant account tools."],
  ["Free to get started", "Browse the marketplace and create an account at no cost."],
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-32 size-[32rem] rounded-full bg-[var(--brand-lilac)]/25 blur-3xl"
        />
        <div className="container-shell relative grid items-center gap-8 py-12 sm:py-16 lg:min-h-[680px] lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-20">
          <div className="z-10 max-w-2xl animate-rise-in">
            <Badge className="border border-[var(--brand-lilac)] bg-[var(--surface-card)] text-[var(--brand-plum)]">
              Tuition and mentorship in Bangladesh
            </Badge>
            <h1 className="mt-5 max-w-2xl font-heading text-[clamp(2.35rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-[var(--charcoal)]">
              Find a tutor for the
              <span className="block text-[var(--brand-primary)]">
                next thing you want to learn.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)]">
              Search reviewed tuition opportunities, compare the details, and
              choose a learning path that fits your goals.
            </p>
            <div className="mt-7">
              <HomeSearchPanel />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[var(--muted)]">
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500" />
                Approved listings
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-[var(--accent-gold)]" />
                Online and in-person
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[var(--brand-lilac)]/45 via-transparent to-[var(--accent-gold)]/20 blur-xl"
            />
            <div className="relative aspect-[1.12/1] overflow-hidden rounded-[2rem] border border-white/80 bg-[var(--surface-card)] shadow-card">
              <Image
                src="/learning-together.svg"
                alt="Illustration of a student and tutor learning together"
                fill
                priority
                unoptimized
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-3 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] px-4 py-3 shadow-card sm:-left-5 sm:bottom-8">
              <p className="text-xs font-semibold text-[var(--muted)]">
                Make learning personal
              </p>
              <p className="mt-1 text-sm font-bold text-[var(--charcoal)]">
                A clearer path starts here
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedTuitions />

      <section className="bg-[var(--background)] py-section sm:py-section-lg">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <SectionHeading
              eyebrow="Explore by subject"
              title="Start with the subject on your mind"
              subtitle="Choose a topic to see currently approved opportunities. Counts are not shown unless the platform can verify them."
              className="max-w-xl"
            />
            <Link
              href="/tuitions"
              className="text-sm font-bold text-[var(--brand-primary)] hover:text-[var(--brand-primary-dark)] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] lg:justify-self-end"
            >
              Browse every listing <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-9 grid auto-rows-fr gap-4 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2">
            {subjects.map((subject) => (
              <Link
                key={subject.name}
                href={`/tuitions?subject=${encodeURIComponent(subject.shortName || subject.name)}`}
                className={`group flex min-h-48 flex-col rounded-2xl border border-[var(--border)] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-card sm:p-6 ${subject.className} ${subject.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-xl border border-current/15 bg-white/10 font-mono text-[10px] font-bold tracking-wide"
                >
                  {subject.code}
                </span>
                <div className="mt-auto pt-8">
                  <h3 className="font-heading text-lg font-bold">
                    {subject.name}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 opacity-80">
                    {subject.description}
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold opacity-80 transition group-hover:translate-x-1">
                  See opportunities <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="bg-[var(--background)] py-section sm:py-section-lg">
        <div className="container-shell">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <SectionHeading
              eyebrow="Simple, transparent plans"
              title="Start free. Choose more when you need it."
              subtitle="Plan details for students and tutors, shown clearly before you decide."
              className="max-w-2xl"
            />
            <Button href="/pricing" variant="secondary">
              Compare plans
            </Button>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {[
              {
                name: "For Students",
                free: "Browse approved tuition posts",
                pro: "Student Pro — $10",
                href: "/pricing?role=student",
                accent: "border-[var(--border)]",
              },
              {
                name: "For Tutors",
                free: "Create a Tutor account and access a role-specific dashboard",
                pro: "Tutor Pro — $15",
                href: "/pricing?role=tutor",
                accent: "border-[var(--accent-gold)]",
              },
            ].map((plan) => (
              <article
                key={plan.name}
                className={`rounded-2xl border bg-[var(--surface-card)] p-6 shadow-sm sm:p-7 ${plan.accent}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-heading text-lg font-bold text-[var(--charcoal)]">
                    {plan.name}
                  </h3>
                  <Badge variant={plan.name.includes("Tutor") ? "warning" : "default"}>
                    Free + Pro
                  </Badge>
                </div>
                <p className="mt-5 text-sm text-[var(--muted)]">{plan.free}</p>
                <p className="mt-2 font-semibold text-[var(--charcoal)]">{plan.pro}</p>
                <Link
                  href={plan.href}
                  className="mt-6 inline-flex min-h-10 items-center text-sm font-bold text-[var(--brand-primary)] hover:text-[var(--brand-primary-dark)] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                >
                  View plan details <span className="ml-1" aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-[var(--muted)]">
            Pro pricing is shown as listed; checkout and plan activation require
            payment service support.
          </p>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--surface)] py-section sm:py-section-lg">
        <div className="container-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Built on clarity"
            title="Trust the details, not inflated numbers"
            subtitle="We focus on useful information and avoid displaying unverified platform statistics."
            className="max-w-xl"
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {trustPoints.map(([title, detail], index) => (
              <li
                key={title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5"
              >
                <span className="font-mono text-xs font-bold text-[var(--brand-primary)]">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-sm font-bold text-[var(--charcoal)]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[var(--background)] py-section sm:py-section-lg">
        <div className="container-shell flex flex-col gap-6 rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
              Our approach
            </p>
            <h2 className="mt-3 text-section-title text-[var(--charcoal)]">
              Built around clear learning goals
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              MentorLagbe brings tuition details, review steps, and role-based
              tools together without relying on unverified success claims.
            </p>
          </div>
          <Button href="/about" variant="secondary">
            About MentorLagbe
          </Button>
        </div>
      </section>

      <section className="bg-[var(--brand-plum)] py-12 text-white sm:py-16">
        <div className="container-shell flex flex-col gap-6 rounded-2xl sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-lilac)]">
              Take your next step
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Learning works better when it fits you.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Join as a learner or tutor and build a profile around your goals.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:min-w-48">
            <Button
              href="/sign-up?role=student"
              className="bg-white text-[var(--brand-plum)] shadow-none hover:bg-[var(--lavender)]"
            >
              Join as a Student
            </Button>
            <Button
              href="/sign-up?role=tutor"
              variant="secondary"
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              Join as a Tutor
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
