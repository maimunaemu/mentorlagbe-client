"use client";

import { useState } from "react";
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
      className="relative isolate overflow-hidden bg-[#17113b] py-section text-white sm:py-section-lg"
    >
      <div aria-hidden="true" className="home-hero-mesh absolute inset-0 opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-1/4 size-96 rounded-full bg-fuchsia-500/15 blur-3xl"
      />
      <div className="container-shell relative z-10">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-200">
              A simple path forward
            </p>
            <h2 className="mt-3 text-section-title text-white">
              How learning comes together
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-violet-100/75">
              One thoughtful process for learners looking for support and
              tutors sharing opportunities.
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Choose a learning journey"
            className="inline-flex w-fit rounded-xl border border-white/20 bg-white/10 p-1 backdrop-blur-sm"
          >
            {[
              ["student", "For Students"],
              ["tutor", "For Tutors"],
            ].map(([value, label]) => (
              <button
                key={value}
                id={`${value}-journey-tab`}
                type="button"
                role="tab"
                aria-controls="journey-steps"
                aria-selected={audience === value}
                tabIndex={audience === value ? 0 : -1}
                onClick={() => setAudience(value)}
                className={`min-h-10 rounded-lg px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                  audience === value
                    ? "bg-white text-indigo-900 shadow-sm"
                    : "text-violet-100 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ScrollReveal
          as="ol"
          id="journey-steps"
          role="tabpanel"
          aria-labelledby={`${audience}-journey-tab`}
          stagger
          className="relative mt-10 grid gap-5 lg:grid-cols-4"
        >
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-[1.375rem] top-8 w-px bg-gradient-to-b from-violet-300/10 via-violet-200/50 to-amber-300/10 lg:bottom-auto lg:left-[7%] lg:right-[7%] lg:top-6 lg:h-px lg:w-auto lg:bg-gradient-to-r"
          />
          {journeys[audience].map(([title, description], index) => (
            <li
              key={title}
              className="relative min-w-0"
            >
              <span className="relative z-10 grid size-12 place-items-center rounded-full border-[5px] border-[#21194d] bg-gradient-to-br from-violet-400 to-fuchsia-500 text-sm font-extrabold text-white shadow-[0_0_26px_rgba(167,139,250,.45)] lg:mx-auto">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div
                className={`mt-4 rounded-2xl border border-white/15 bg-white/[0.07] p-5 shadow-lg backdrop-blur-md transition hover:-translate-y-1 hover:border-violet-300/45 hover:bg-white/[0.1] hover:shadow-[0_18px_42px_rgba(109,40,217,.2)] ${
                  index % 2 === 1 ? "lg:mt-12" : ""
                }`}
              >
                <h3 className="text-base font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-violet-100/75">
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
