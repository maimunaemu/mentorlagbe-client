"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function AppError({ retry }) {
  return (
    <main className="container-shell flex min-h-[65vh] items-center justify-center py-16">
      <section
        role="alert"
        className="w-full max-w-xl rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-6 text-center shadow-card sm:p-9"
      >
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-red-50 text-2xl font-bold text-red-700 dark:bg-red-950 dark:text-red-200">
          !
        </span>
        <h1 className="mt-5 text-section-title text-[var(--charcoal)]">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
          This page could not be displayed. Try again, or return to the
          homepage.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={retry}>Try again</Button>
          <Button href="/" variant="secondary">
            Back to Home
          </Button>
        </div>
        <Link
          href="/"
          className="sr-only"
          aria-label="Return to MentorLagbe home"
        >
          Home
        </Link>
      </section>
    </main>
  );
}
