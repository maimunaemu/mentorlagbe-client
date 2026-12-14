"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Browse Tuitions", href: "/tuitions" },
  { label: "Pricing / Pro Plans", href: "/pricing" },
  { label: "How It Works / About", href: "/#how-it-works" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-[rgba(250,249,252,0.88)] backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="container-shell grid h-18 grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[auto_1fr_auto]"
      >
        <Logo />

        <div className="hidden min-w-0 items-center justify-center gap-4 lg:flex xl:gap-6">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[var(--muted)] transition hover:text-[var(--brand-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href="/sign-in" variant="secondary" size="sm">
            Sign In
          </Button>
          <Button href="/sign-up" size="sm">
            Sign Up
          </Button>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-[var(--border)] bg-white text-[var(--charcoal)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((current) => !current)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
            {open ? (
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--border)] bg-white px-5 pb-6 pt-3 sm:px-8 lg:hidden"
        >
          <div className="mx-auto flex w-full max-w-[var(--content-width)] flex-col">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="border-b border-[var(--border)] py-4 text-sm font-semibold text-[var(--charcoal)]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button href="/sign-in" variant="secondary" size="md" onClick={() => setOpen(false)}>
                Sign In
              </Button>
              <Button href="/sign-up" size="md" onClick={() => setOpen(false)}>
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
