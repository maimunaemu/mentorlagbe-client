"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Primitives";

const plansByRole = {
  student: {
    label: "Student",
    proName: "Student Pro",
    proPrice: "$10",
    freeFeatures: [
      "Browse approved tuition opportunities",
      "Create a student account",
      "Use a role-specific dashboard",
    ],
  },
  tutor: {
    label: "Tutor",
    proName: "Tutor Pro",
    proPrice: "$15",
    freeFeatures: [
      "Create a tutor account",
      "Access a tutor-specific dashboard",
      "Explore tutor tools as they become available",
    ],
  },
};

export function PricingPlans({ initialRole }) {
  const [role, setRole] = useState(initialRole);
  const plan = plansByRole[role];

  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-5xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
            Pricing
          </p>
          <h1 className="mt-3 text-page-title text-[var(--charcoal)]">
            Start free. Upgrade when it makes sense.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">
            Compare the current plans for students and tutors. Paid checkout is
            not active yet.
          </p>
        </header>

        <div
          aria-label="Choose a plan audience"
          className="mx-auto mt-8 inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface-card)] p-1"
        >
          {Object.entries(plansByRole).map(([value, option]) => (
            <button
              key={value}
              type="button"
              aria-pressed={role === value}
              onClick={() => setRole(value)}
              className={`min-h-10 rounded-lg px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                role === value
                  ? "bg-[var(--brand-primary)] text-white"
                  : "text-[var(--muted)] hover:text-[var(--charcoal)]"
              }`}
            >
              For {option.label}s
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="flex flex-col rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-heading text-xl font-bold text-[var(--charcoal)]">
                Free
              </h2>
              <Badge>Available</Badge>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)]">
              $0
              <span className="ml-1 text-sm font-medium text-[var(--muted)]">
                / month
              </span>
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              Get started with the essential {plan.label.toLowerCase()} tools.
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {plan.freeFeatures.map((feature) => (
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
            <Button
              href={`/sign-up?role=${role}`}
              variant="secondary"
              className="mt-8 w-full"
            >
              Join as a {plan.label}
            </Button>
          </article>

          <article className="flex flex-col rounded-panel border border-[var(--brand-lilac)] bg-[var(--surface-card)] p-6 shadow-card sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-heading text-xl font-bold text-[var(--charcoal)]">
                {plan.proName}
              </h2>
              <Badge variant="warning">Not available yet</Badge>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)]">
              {plan.proPrice}
              <span className="ml-1 text-sm font-medium text-[var(--muted)]">
                / month
              </span>
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              The listed price is shown for reference. Pro features and payment
              activation will be announced when checkout is supported.
            </p>
            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-6 text-[var(--muted)]">
              No payment will be taken from this page.
            </div>
            <Button
              type="button"
              disabled
              className="mt-8 w-full"
              title="Pro checkout is not available yet"
            >
              Checkout unavailable
            </Button>
          </article>
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-[var(--muted)]">
          Plan availability may change. The platform will display payment
          options only after a supported checkout flow is configured.
        </p>
      </div>
    </main>
  );
}
