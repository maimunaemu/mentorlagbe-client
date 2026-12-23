import Image from "next/image";
import Link from "next/link";
import { FeaturedTuitions } from "@/components/tuition/FeaturedTuitions";
import { HomePricing } from "@/components/home/HomePricing";
import { RoleAwareCTA } from "@/components/auth/RoleAwareCTA";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { SubjectMarquee } from "@/components/home/SubjectMarquee";
import { Button } from "@/components/ui/Button";
import { Badge, Container, SectionHeading } from "@/components/ui/Primitives";

const subjects = [
  {
    name: "Mathematics",
    query: "Math",
    icon: "math",
    description: "Build problem-solving confidence, one concept at a time.",
    className: "col-span-2 row-span-1 md:row-span-2",
    tone: "from-violet-700 via-indigo-700 to-fuchsia-600 text-white",
  },
  {
    name: "Physics",
    query: "Physics",
    icon: "physics",
    description: "Connect equations with the world around you.",
    className: "col-span-2 md:col-span-2",
    tone: "from-blue-700 via-indigo-600 to-violet-600 text-white",
  },
  {
    name: "Programming",
    query: "Programming",
    icon: "code",
    description: "Learn by making useful things.",
    className: "col-span-1",
    tone: "from-amber-300 via-orange-300 to-rose-300 text-slate-950",
  },
  {
    name: "IELTS",
    query: "IELTS",
    icon: "language",
    description: "Prepare with a focused study plan.",
    className: "col-span-1",
    tone: "from-pink-600 via-rose-600 to-fuchsia-600 text-white",
  },
  {
    name: "Chemistry",
    query: "Chemistry",
    icon: "chemistry",
    description: "Make the details easier to understand.",
    className: "col-span-1",
    tone: "from-emerald-700 via-teal-600 to-cyan-600 text-white",
  },
  {
    name: "Accounting",
    query: "Accounting",
    icon: "accounting",
    description: "Practice with clear, step-by-step guidance.",
    className: "col-span-2 md:col-span-2",
    tone: "from-amber-100 via-orange-200 to-rose-200 text-slate-950",
  },
  {
    name: "English",
    query: "English",
    icon: "english",
    description: "Strengthen communication through practical learning.",
    className: "col-span-1",
    tone: "from-sky-700 via-blue-700 to-indigo-700 text-white",
  },
  {
    name: "Biology",
    query: "Biology",
    icon: "biology",
    description: "Explore living systems with clear explanations.",
    className: "col-span-1",
    tone: "from-lime-100 via-emerald-200 to-teal-200 text-slate-950",
  },
];

const trustPoints = [
  ["Reviewed listings", "Tuition posts are reviewed before appearing publicly."],
  ["Useful details", "Compare subject, level, mode, fee, and schedule information."],
  ["Role-specific tools", "Students, tutors, and admins have relevant account workspaces."],
  ["Free to explore", "Browse the marketplace and create an account at no cost."],
];

const sampleFeedback = [
  "Clear details make it easier to compare tuition opportunities before reaching out.",
  "The student and tutor steps make the process easier to understand.",
  "It helps to see online and in-person options in one place.",
];

const subjectIcons = {
  math: (
    <path
      d="M17 5H8l3 6-4 8h9m-6-8h5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  physics: (
    <>
      <ellipse cx="12" cy="12" rx="8.5" ry="3.5" stroke="currentColor" strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="8.5" ry="3.5" stroke="currentColor" strokeWidth="1.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="8.5" ry="3.5" stroke="currentColor" strokeWidth="1.6" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" />
    </>
  ),
  code: (
    <path
      d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  language: (
    <>
      <path d="M4 5h11v9H9l-4 3v-3H4V5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 8v3m-1.5-1.5h3m4 1.5h4v7h-2l-2 2v-2h-1v-8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </>
  ),
  chemistry: (
    <>
      <path d="M9 4h6m-5 0v6l-5 8a1.5 1.5 0 0 0 1.3 2.2h11.4A1.5 1.5 0 0 0 19 18l-5-8V4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.5 15h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  accounting: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h2m4 0h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  english: (
    <>
      <path d="M4 5.5c2.8-.7 5.5-.2 8 1.5v13c-2.5-1.7-5.2-2.2-8-1.5v-13Zm16 0c-2.8-.7-5.5-.2-8 1.5v13c2.5-1.7 5.2-2.2 8-1.5v-13Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </>
  ),
  biology: (
    <>
      <path d="M19 4c-7.5.2-12 3.2-12 8.2A5.8 5.8 0 0 0 13 18c5 0 6-7.5 6-14Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M5 20c2.2-4 5.1-6.7 9-9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
};

function SubjectIcon({ name }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="size-6"
    >
      {subjectIcons[name]}
    </svg>
  );
}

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
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                href="/tuitions"
                size="lg"
                className="home-shine w-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 !shadow-[0_12px_32px_rgba(139,92,246,0.42)] hover:!shadow-[0_18px_42px_rgba(217,70,239,0.48)] sm:w-auto"
              >
                Browse Tuitions
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="size-4"
                >
                  <path
                    d="M4 10h12m-5-5 5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
              <RoleAwareCTA
                audience="tutor"
                label="Become a Tutor"
                variant="secondary"
                size="lg"
                className="w-full !border-white/30 !bg-white/10 !text-white backdrop-blur-md hover:!bg-white/15 sm:w-auto"
              />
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
            className="mt-9 grid auto-rows-[150px] grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6"
          >
            {subjects.map((subject) => (
              <Link
                key={subject.name}
                href={`/tuitions?subject=${encodeURIComponent(subject.query)}`}
                className={`home-bento-tile group relative isolate flex min-h-[150px] flex-col overflow-hidden rounded-3xl border border-white/30 bg-gradient-to-br p-5 shadow-sm sm:p-6 ${subject.className} ${subject.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-7 -top-8 size-28 rounded-full border-[18px] border-current/10"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-12 right-10 size-28 rounded-full border-[16px] border-current/10"
                />
                <span className="relative grid size-11 place-items-center rounded-xl border border-current/15 bg-white/15 backdrop-blur-sm">
                  <SubjectIcon name={subject.icon} />
                </span>
                <div className="relative mt-auto pt-6">
                  <h3 className="font-heading text-lg font-bold leading-tight">
                    {subject.name}
                  </h3>
                  <p className="mt-1.5 max-w-sm text-xs leading-5 opacity-85 sm:text-sm">
                    {subject.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold">
                    Explore subject
                    <span aria-hidden="true" className="transition group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </ScrollReveal>
        </div>
      </ScrollReveal>

      <HowItWorks />

      <HomePricing />

      <ScrollReveal
        as="section"
        className="bg-gradient-to-b from-[var(--surface)] to-[var(--background)] py-section sm:py-section-lg"
      >
        <Container>
          <SectionHeading
            eyebrow="Sample feedback"
            title="Clarity helps you choose your next step"
            subtitle="These illustrative statements show the kind of experience we aim to support. They are samples, not real user testimonials."
            align="center"
            className="max-w-3xl"
          />
          <ScrollReveal
            as="div"
            stagger
            className="mt-10 grid gap-4 md:grid-cols-3"
          >
            {sampleFeedback.map((quote) => (
              <article
                key={quote}
                className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface-card)]/80 p-5 shadow-card backdrop-blur-md sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="size-8 text-[var(--brand-primary)]"
                  >
                    <path
                      d="M10 11H5.5A1.5 1.5 0 0 1 4 9.5V6.8A1.8 1.8 0 0 1 5.8 5H10v6Zm10 0h-4.5A1.5 1.5 0 0 1 14 9.5V6.8A1.8 1.8 0 0 1 15.8 5H20v6Zm-10 0c0 4-1.6 6.4-5 8m15-8c0 4-1.6 6.4-5 8"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <Badge className="shrink-0">Sample feedback</Badge>
                </div>
                <blockquote className="mt-5 flex-1 text-base font-medium leading-7 text-[var(--charcoal)]">
                  “{quote}”
                </blockquote>
                <p className="mt-5 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
                  Illustrative example · not attributed to a user
                </p>
              </article>
            ))}
          </ScrollReveal>

          <ScrollReveal
            as="ul"
            stagger
            className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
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
          </ScrollReveal>
        </Container>
      </ScrollReveal>

      <ScrollReveal
        as="section"
        className="relative isolate overflow-hidden py-section sm:py-section-lg"
      >
        <div aria-hidden="true" className="home-hero-mesh absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-fuchsia-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 left-1/4 size-96 rounded-full bg-amber-300/15 blur-3xl"
        />
        <Container className="relative">
          <div className="flex flex-col gap-8 rounded-[2rem] border border-white/15 bg-white/[0.05] p-6 text-white shadow-[0_26px_80px_rgba(5,3,22,0.28)] backdrop-blur-md sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-200">
              Take your next step
              </p>
              <h2 className="mt-3 text-section-title text-white">
                Find a learning path that feels right for you.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-violet-100/80 sm:text-base">
                Browse approved opportunities or create a profile to take your
                next step as a student or tutor.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[340px] lg:flex-col">
              <RoleAwareCTA
                audience="student"
                label="Join as Student"
                className="home-shine bg-white !text-[#17113b] shadow-none hover:bg-[var(--lavender)]"
              />
              <RoleAwareCTA
                audience="tutor"
                label="Join as Tutor"
                variant="secondary"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
              />
            </div>
          </div>
        </Container>
      </ScrollReveal>
    </main>
  );
}
