import { Button } from "@/components/ui/Button";

const roleCards = [
  {
    eyebrow: "For learners",
    title: "Learn with the right guidance",
    description:
      "Discover tutors and mentors aligned with your subject, goals, schedule, and preferred learning style.",
    icon: "student",
  },
  {
    eyebrow: "For tutors",
    title: "Turn expertise into opportunity",
    description:
      "Present your strengths, manage tuition opportunities, and build meaningful learning relationships.",
    icon: "tutor",
  },
  {
    eyebrow: "For mentors",
    title: "Help people move forward",
    description:
      "Offer practical direction, career clarity, and ongoing support through focused mentorship.",
    icon: "mentor",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    description: "Choose a subject, goal, or area of guidance to begin.",
  },
  {
    number: "02",
    title: "Discover a strong match",
    description: "Compare relevant tutors, mentors, and tuition opportunities.",
  },
  {
    number: "03",
    title: "Learn and make progress",
    description: "Connect, plan your sessions, and keep momentum visible.",
  },
];

function FeatureIcon({ name }) {
  if (name === "student") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none">
        <path d="m3 9 9-5 9 5-9 5-9-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M7 12v4.5c2.8 2 7.2 2 10 0V12M21 9v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "tutor") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none">
        <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.7" />
        <path d="M7 9h10M7 13h6M7 17h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none">
      <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M5.5 19c.8-3.2 3-5 6.5-5s5.7 1.8 6.5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <section className="overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid min-h-[680px] max-w-[1200px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--brand-lilac)] bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-plum)]">
              <span className="size-2 rounded-full bg-[var(--brand-primary)]" />
              Smart learning, thoughtfully matched
            </div>
            <h1 className="text-[clamp(3rem,7vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.065em] text-[var(--charcoal)]">
              Your next breakthrough
              <span className="block text-[var(--brand-primary)]">starts with guidance.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              MentorLagbe brings learners, tutors, and mentors together for more focused tuition and meaningful progress.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="#find-tutors" size="lg">
                Find a tutor
                <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none">
                  <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Button>
              <Button href="#explore" variant="secondary" size="lg">
                Explore opportunities
              </Button>
            </div>
          </div>

          <div id="find-tutors" className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -inset-8 rounded-full bg-[var(--lavender)]/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white bg-white p-5 shadow-[0_28px_80px_rgba(72,35,92,0.14)] sm:p-7">
              <div className="rounded-[24px] bg-[var(--brand-plum)] p-6 text-white">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-lilac)]">Learning match</p>
                  <span className="rounded-full border border-white/20 px-3 py-1 text-xs">Active</span>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="grid size-14 place-items-center rounded-2xl bg-white text-[var(--brand-plum)]">
                    <FeatureIcon name="student" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">A clearer path</p>
                    <p className="mt-1 text-sm text-white/70">Built around your goals</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-[20px] border border-[var(--border)] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">Find</p>
                  <p className="mt-3 font-bold text-[var(--charcoal)]">Subject guidance</p>
                </div>
                <div className="rounded-[20px] bg-[var(--lavender)] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--brand-primary)]">Build</p>
                  <p className="mt-3 font-bold text-[var(--charcoal)]">Steady progress</p>
                </div>
              </div>

              <div className="mt-5 rounded-[20px] border border-[var(--border)] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[var(--charcoal)]">Your learning plan</span>
                  <span className="text-[var(--brand-primary)]">Ready</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--lavender)]">
                  <div className="h-full w-2/3 rounded-full bg-[var(--brand-primary)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-primary)]">One platform, three roles</p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)] sm:text-5xl">
              Support for every stage of learning
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {roleCards.map((card) => (
              <article
                key={card.title}
                className="group rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-lilac)] hover:shadow-[0_18px_50px_rgba(72,35,92,0.08)] sm:p-8"
              >
                <div className="grid size-12 place-items-center rounded-2xl bg-[var(--lavender)] text-[var(--brand-primary)] transition group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                  <FeatureIcon name={card.icon} />
                </div>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-primary)]">{card.eyebrow}</p>
                <h3 className="mt-3 text-xl font-bold tracking-[-0.025em] text-[var(--charcoal)]">{card.title}</h3>
                <p className="mt-4 leading-7 text-[var(--muted)]">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="explore" className="border-y border-[var(--border)] bg-[var(--lavender)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-primary)]">Simple from the start</p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[var(--charcoal)] sm:text-5xl">
                A clear path from need to next step
              </h2>
            </div>
            <Button href="#get-started" variant="secondary" size="lg">
              Explore MentorLagbe
            </Button>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="rounded-[24px] border border-white/80 bg-white p-6 sm:p-8">
                <span className="font-mono text-sm font-bold text-[var(--brand-primary)]">{step.number}</span>
                <h3 className="mt-12 text-xl font-bold text-[var(--charcoal)]">{step.title}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="get-started" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-[var(--brand-plum)] px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="absolute -left-16 -top-20 size-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-28 -right-16 size-72 rounded-full border border-white/10" />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-lilac)]">Start your next chapter</p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-white sm:text-5xl">
                Learn with intention. Grow with support.
              </h2>
              <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">
                MentorLagbe is designed to make every learning connection more relevant and productive.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="#find-tutors" size="lg" className="bg-white text-[var(--brand-plum)] hover:bg-[var(--lavender)]">
                  Find guidance
                </Button>
                <Button href="#how-it-works" variant="secondary" size="lg" className="border-white/20 bg-transparent text-white hover:border-white/40 hover:bg-white/10">
                  See how it works
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
