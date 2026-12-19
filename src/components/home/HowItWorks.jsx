"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/Primitives";
import { ScrollReveal } from "@/components/home/ScrollReveal";

const journeys = {
  student: [
    ["Explore by goal", "Search approved listings by subject, level, and learning mode."],
    ["Compare the details", "Review fees, schedule expectations, location, and tutor information."],
    ["Send an application", "Share a preferred schedule and a short note with your application."],
    ["Follow your progress", "Return to your dashboard to review application updates."],
  ],
  tutor: [
    ["Create your profile", "Set up your teaching profile with the subjects and levels you support."],
    ["Post a tuition", "Describe the learning goals, fee, schedule, and mode clearly."],
    ["Complete review", "Wait for the Admin moderation decision before public listing."],
    ["Manage enquiries", "Review student applications from the tutor dashboard."],
  ],
};

export function HowItWorks() {
  const [audience, setAudience] = useState("student");

  return (
    <ScrollReveal
      as="section"
      id="how-it-works"
      className="bg-[var(--surface)] py-section sm:py-section-lg"
    >
      <div className="container-shell">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <SectionHeading
            eyebrow="A simple path forward"
            title="Make the next learning step clear"
            subtitle="One thoughtful process for learners looking for support and tutors sharing opportunities."
            className="max-w-2xl"
          />
          <div
            role="tablist"
            aria-label="Choose a learning journey"
            className="inline-flex w-fit rounded-xl border border-[var(--border)] bg-[var(--surface-card)] p-1"
          >
            {[
              ["student", "For Students"],
              ["tutor", "For Tutors"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={audience === value}
                onClick={() => setAudience(value)}
                className={`min-h-10 rounded-lg px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                  audience === value
                    ? "bg-[var(--brand-primary)] text-white"
                    : "text-[var(--muted)] hover:text-[var(--charcoal)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ScrollReveal
          as="ol"
          role="tabpanel"
          stagger
          className="relative mt-10 grid gap-5 lg:grid-cols-2"
        >
          {journeys[audience].map(([title, description], index) => (
            <li
              key={title}
              className="relative flex min-h-32 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card sm:p-6"
            >
              <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border-4 border-[var(--surface)] bg-[var(--brand-primary)] text-sm font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-base font-bold text-[var(--charcoal)]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ScrollReveal>
      </div>
    </ScrollReveal>
  );
}
