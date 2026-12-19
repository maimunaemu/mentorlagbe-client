import Image from "next/image";
import Link from "next/link";
import { FeaturedTuitions } from "@/components/tuition/FeaturedTuitions";
import { HomeSearchPanel } from "@/components/home/HomeSearchPanel";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { SubjectMarquee } from "@/components/home/SubjectMarquee";
import { Button } from "@/components/ui/Button";
import { Badge, Container, SectionHeading } from "@/components/ui/Primitives";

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
      <section className="relative isolate overflow-hidden bg-[#17113b] text-white">
        <div aria-hidden="true" className="home-hero-mesh absolute inset-0" />
        <div
          aria-hidden="true"
          className="home-hero-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="home-float pointer-events-none absolute -left-28 top-24 size-64 rounded-full bg-fuchsia-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="home-float home-float-delayed pointer-events-none absolute -right-20 bottom-10 size-72 rounded-full bg-amber-300/15 blur-3xl"
        />
        <Container className="relative grid items-center gap-10 py-14 sm:py-18 lg:min-h-[680px] lg:grid-cols-[1.08fr_.92fr] lg:gap-12 lg:py-20">
          <div className="z-10 max-w-2xl animate-rise-in">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-violet-100 shadow-sm backdrop-blur-md">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,.8)]"
              />
              Bangladesh&apos;s tuition marketplace
            </span>
            <h1 className="mt-5 max-w-2xl font-heading text-[clamp(2.2rem,4.7vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-white">
              Find Your Ideal Tutor or{" "}
              <span className="home-gradient-text">
                Mentorship Batch Today
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-violet-100/85 sm:text-lg">
              Explore reviewed tuition opportunities, compare the details, and
              find a learning path that fits your goals.
            </p>
            <div className="mt-7">
              <HomeSearchPanel />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-violet-100/80">
              <span className="inline-flex items-center gap-2">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 text-emerald-300" fill="none">
                  <path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Admin-reviewed listings
              </span>
              <span className="inline-flex items-center gap-2">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 text-amber-300" fill="none">
                  <path d="M3 6.5h8v7H3zM11 9h3l3 3v1.5h-6zM6 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM14 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                Online and in-person learning
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet-400/40 via-fuchsia-400/15 to-amber-300/30 blur-xl"
            />
            <div className="home-float relative aspect-[1.12/1] overflow-hidden rounded-[2rem] border border-white/50 bg-white/90 p-2 shadow-[0_32px_90px_rgba(5,3,22,0.42)] sm:p-3">
              <Image
                src="/learning-together.svg"
                alt="Illustration of a student and tutor learning together"
                fill
                priority
                unoptimized
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="rounded-[1.5rem] object-cover"
              />
            </div>
            <div className="home-float home-float-delayed absolute -left-2 top-5 z-10 flex max-w-[195px] items-center gap-3 rounded-2xl border border-white/60 bg-[var(--surface-card)]/95 p-3 shadow-card backdrop-blur sm:-left-7 sm:top-10 sm:p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
                  <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>
                <span className="block text-xs font-bold text-[var(--charcoal)]">
                  Admin-reviewed
                </span>
                <span className="mt-0.5 block text-[11px] text-[var(--muted)]">
                  Tuition listings
                </span>
              </span>
            </div>
            <div className="home-float absolute -bottom-4 right-0 z-10 flex items-center gap-3 rounded-2xl border border-white/60 bg-[var(--surface-card)]/95 p-3 shadow-card backdrop-blur sm:-right-4 sm:bottom-7 sm:p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-200">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M3 10h18M8 5v14" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
              <span>
                <span className="block text-xs font-bold text-[var(--charcoal)]">
                  Flexible learning
                </span>
                <span className="mt-0.5 block text-[11px] text-[var(--muted)]">
                  Online or in person
                </span>
              </span>
            </div>
          </div>
        </Container>
      </section>

      <SubjectMarquee />

      <FeaturedTuitions />

      <ScrollReveal
        as="section"
        className="bg-[var(--background)] py-section sm:py-section-lg"
      >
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
          <ScrollReveal
            as="div"
            stagger
            className="mt-9 grid auto-rows-fr gap-4 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2"
          >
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
          </ScrollReveal>
        </div>
      </ScrollReveal>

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
