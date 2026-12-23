"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { Badge, SectionHeading } from "@/components/ui/Primitives";
import { ProSubscribeButton } from "@/components/pricing/ProSubscribeButton";
import { RoleAwareCTA } from "@/components/auth/RoleAwareCTA";

const plansByRole = {
  student: {
    label: "Student",
    proName: "Student Pro",
    proPrice: "$10",
    features: [
      "Browse approved tuition opportunities",
      "Create a student account",
      "Use a role-specific dashboard",
    ],
  },
  tutor: {
    label: "Tutor",
    proName: "Tutor Pro",
    proPrice: "$15",
    features: [
      "Create a tutor account",
      "Access a tutor-specific dashboard",
      "Explore tutor tools as they become available",
    ],
  },
};

export function HomePricing() {
  const [role, setRole] = useState("student");
  const plan = plansByRole[role];

  return (
    <ScrollReveal
      as="section"
      className="bg-[var(--surface)] py-section sm:py-section-lg"
    >
      <div className="container-shell">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <SectionHeading
            eyebrow="Simple, transparent plans"
            title="Start free. Choose more when you need it."
            subtitle="Compare the current options for students and tutors before choosing a plan."
            className="max-w-2xl"
          />
          <div
            role="group"
            aria-label="Choose a plan audience"
            className="inline-flex w-fit rounded-xl border border-[var(--border)] bg-[var(--surface-card)] p-1"
          >
            {Object.entries(plansByRole).map(([value, option]) => (
              <button
                key={value}
                type="button"
                aria-pressed={role === value}
                onClick={() => setRole(value)}
                className={`min-h-10 rounded-lg px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                  role === value
                    ? "bg-[var(--brand-primary)] text-white shadow-sm dark:bg-violet-700"
                    : "text-[var(--muted)] hover:bg-[var(--lavender)] hover:text-[var(--charcoal)]"
                }`}
              >
                For {option.label}s
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 grid items-stretch gap-5 md:grid-cols-2">
          <article className="flex h-full flex-col rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-heading text-xl font-bold text-[var(--charcoal)]">
                Free
              </h3>
              <Badge>Available</Badge>
            </div>
            <p className="mt-5 text-4xl font-bold tracking-tight text-[var(--charcoal)]">
              $0
              <span className="ml-1 text-sm font-medium text-[var(--muted)]">
                / month
              </span>
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              Get started with the essential {plan.label.toLowerCase()} tools.
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex gap-2 text-sm leading-6 text-[var(--charcoal)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 text-[var(--brand-primary)]"
                  >
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <RoleAwareCTA
              audience={role}
              label={`Join as a ${plan.label}`}
              variant="secondary"
              className="mt-8 w-full"
            />
          </article>

          <article className="home-gradient-border flex h-full flex-col rounded-panel p-px shadow-[0_18px_56px_rgba(124,58,237,0.16)]">
            <div className="flex h-full flex-col rounded-[calc(var(--panel-radius)-1px)] bg-[var(--surface-card)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-heading text-xl font-bold text-[var(--charcoal)]">
                  {plan.proName}
                </h3>
                <Badge variant="warning">Most Popular</Badge>
              </div>
              <p className="mt-5 text-4xl font-bold tracking-tight text-[var(--charcoal)]">
                {plan.proPrice}
                <span className="ml-1 text-sm font-medium text-[var(--muted)]">
                  / month
                </span>
              </p>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {role === "tutor"
                  ? "Post unlimited tuition listings with the Pro Tutor plan."
                  : "Unlock Pro Student benefits with a one-time Stripe payment."}
              </p>
              <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-6 text-[var(--muted)]">
                Secure checkout powered by Stripe. Your plan upgrades
                automatically after successful payment.
              </div>
              <ProSubscribeButton role={role} className="home-shine mt-8 w-full" label="Upgrade to Pro" />
              <Button
                href={`/pricing?role=${role}`}
                variant="ghost"
                className="mt-2 w-full"
              >
                View plan details
              </Button>
            </div>
          </article>
        </div>
      </div>
    </ScrollReveal>
  );
}
