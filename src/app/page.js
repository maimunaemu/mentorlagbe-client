import { Button } from "@/components/ui/Button";
import { FeaturedTuitions } from "@/components/tuition/FeaturedTuitions";
import Link from "next/link";

const subjects = [
  {
    name: "Mathematics",
    code: "MATH",
    description: "Build confidence through structured problem-solving.",
  },
  {
    name: "Physics",
    code: "PHYS",
    description: "Understand concepts, equations, and real-world systems.",
  },
  {
    name: "Programming",
    code: "CODE",
    description: "Learn practical coding from fundamentals to projects.",
  },
  {
    name: "IELTS",
    code: "LANG",
    description: "Prepare strategically for every part of the exam.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share your goal",
    description: "Tell us the subject, level, mode, or career direction you want to pursue.",
  },
  {
    number: "02",
    title: "Explore the match",
    description: "Review relevant tuition opportunities and the guidance they offer.",
  },
  {
    number: "03",
    title: "Start learning",
    description: "Connect with the right person and turn a clear plan into steady progress.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid min-h-[680px] max-w-[1200px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--brand-lilac)] bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-plum)]">
              <span className="size-2 rounded-full bg-[var(--brand-primary)]" />
              Smart tuition and mentorship
            </div>
            <h1 className="text-[clamp(3.25rem,7vw,5.8rem)] font-bold leading-[0.96] tracking-[-0.065em] text-[var(--charcoal)]">
              Find guidance.
              <span className="block text-[var(--brand-primary)]">Build confidence.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              MentorLagbe connects learners with tutors and mentors for focused private tuition and purposeful growth.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/tuitions" size="lg">
                Browse Tuitions
              </Button>
              <Button href="/become-tutor" variant="secondary" size="lg">
                Become a Tutor
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]" aria-label="MentorLagbe learning journey">
            <div className="absolute -inset-8 rounded-full bg-[var(--lavender)]/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white bg-white p-5 shadow-[0_28px_80px_rgba(72,35,92,0.14)] sm:p-7">
              <div className="rounded-[24px] bg-[var(--brand-plum)] p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-lilac)]">
                  Your learning space
                </p>
                <div className="mt-8 flex items-center justify-between gap-5">
                  <div>
                    <p className="text-2xl font-bold">A clearer next step</p>
                    <p className="mt-2 text-sm text-white/70">Goals, sessions, and guidance</p>
                  </div>
                  <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white text-[var(--brand-plum)]">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-8" fill="none">
                      <path d="m3 9 9-5 9 5-9 5-9-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                      <path d="M7 12v4.5c2.8 2 7.2 2 10 0V12" stroke="currentColor" strokeWidth="1.7" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-[20px] border border-[var(--border)] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">Discover</p>
                  <p className="mt-3 font-bold text-[var(--charcoal)]">Relevant tutors</p>
                </div>
                <div className="rounded-[20px] bg-[var(--lavender)] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--brand-primary)]">Progress</p>
                  <p className="mt-3 font-bold text-[var(--charcoal)]">One step at a time</p>
                </div>
              </div>
              <div className="mt-5 rounded-[20px] border border-[var(--border)] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[var(--charcoal)]">Learning plan</span>
                  <span className="text-[var(--brand-primary)]">Personal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturedTuitions />

      <section id="how-it-works" className="border-y border-[var(--border)] bg-[var(--lavender)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
              How it works
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)] sm:text-5xl">
              From a learning need to a practical plan
            </h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="relative min-h-72 rounded-[28px] border border-white/80 bg-white p-6 sm:p-8"
              >
                <span className="font-mono text-sm font-bold text-[var(--brand-primary)]">
                  {step.number}
                </span>
                <div className="absolute right-6 top-6 grid size-12 place-items-center rounded-full border border-[var(--border)] text-[var(--brand-primary)]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
                    <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="mt-20 text-xl font-bold text-[var(--charcoal)]">{step.title}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="popular-subjects" className="bg-[var(--surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                Popular subjects
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)] sm:text-5xl">
                Start with what matters to you
              </h2>
            </div>
            <Button href="/tuitions" variant="secondary" size="md">
              Explore all subjects
            </Button>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {subjects.map((subject) => (
              <Link
                key={subject.name}
                href={`/tuitions?subject=${encodeURIComponent(subject.name)}`}
                className="group min-h-64 rounded-[24px] border border-[var(--border)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-lilac)] hover:shadow-[0_18px_50px_rgba(72,35,92,0.08)]"
              >
                <div className="grid size-14 place-items-center rounded-2xl bg-[var(--lavender)] font-mono text-xs font-bold tracking-[0.08em] text-[var(--brand-primary)] transition group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                  {subject.code}
                </div>
                <h3 className="mt-12 text-xl font-bold text-[var(--charcoal)]">{subject.name}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">{subject.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-8 rounded-[32px] border border-[var(--border)] bg-[var(--lavender)] p-6 sm:p-10 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                The MentorLagbe approach
              </p>
              <h2 className="mt-4 max-w-xl text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)]">
                Meaningful matches, clear communication, steady progress
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {[
                "Relevant learning goals",
                "Transparent tuition details",
                "Separate paths for tutors and mentors",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 text-sm font-bold text-[var(--charcoal)]">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--brand-primary)] text-xs text-white">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing-preview" className="border-y border-[var(--border)] bg-[var(--surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
              Pro plans
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)] sm:text-5xl">
              Choose more room to grow
            </h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            {[
              { name: "Student Pro", price: "$10", description: "A flexible plan designed for learners seeking deeper support." },
              { name: "Tutor Pro", price: "$15", description: "A focused plan designed for tutors building their presence." },
            ].map((plan) => (
              <article key={plan.name} className="rounded-[28px] border border-[var(--border)] bg-white p-6 sm:p-8">
                <p className="text-sm font-bold text-[var(--brand-primary)]">{plan.name}</p>
                <p className="mt-5 text-5xl font-bold tracking-[-0.05em] text-[var(--charcoal)]">{plan.price}</p>
                <p className="mt-5 leading-7 text-[var(--muted)]">{plan.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button href="/pricing" variant="secondary" size="lg">
              View full pricing
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
