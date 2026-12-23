"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { RoleAwareCTA } from "@/components/auth/RoleAwareCTA";

const footerLinks = [
  ["Browse Tuitions", "/tuitions"],
  ["Pricing", "/pricing"],
  ["About MentorLagbe", "/about"],
  ["Become a Tutor", "/sign-up?role=tutor"],
];

function SocialIcon({ label, children }) {
  return (
    <span
      role="img"
      aria-label={`${label} social profile coming soon`}
      title={`${label} social profile coming soon`}
      className="grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-card)] text-sm font-bold text-[var(--brand-plum)]"
    >
      {children}
    </span>
  );
}

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return null;

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface-card)]">
      <div className="container-shell grid gap-8 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-[1.3fr_.8fr_1fr] lg:gap-12">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
            A clearer way to find learning support and share teaching
            opportunities across Bangladesh.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold text-[var(--charcoal)]">
            Explore
          </h2>
          <ul className="mt-4 space-y-3">
            {footerLinks.map(([label, href]) => (
              <li key={label}>
                {label === "Become a Tutor" ? <RoleAwareCTA audience="tutor" label={label} variant="ghost" className="h-auto p-0 text-sm font-normal" /> : <Link
                  href={href}
                  className="text-sm text-[var(--muted)] transition hover:text-[var(--brand-primary)] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                >
                  {label}
                </Link>}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold text-[var(--charcoal)]">
            Contact & community
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-6 text-[var(--muted)]">
            Contact details and official social profiles will be published here
            when available.
          </p>
          <div className="mt-4 flex gap-2">
            <SocialIcon label="Facebook">f</SocialIcon>
            <SocialIcon label="Instagram">◎</SocialIcon>
            <SocialIcon label="LinkedIn">in</SocialIcon>
            <SocialIcon label="X">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-6.4L6.6 22H3.5l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2zm-1.1 18h1.7L8.3 3.9H6.5L17.8 20z" />
              </svg>
            </SocialIcon>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="container-shell flex min-h-14 flex-col justify-center gap-1 py-3 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© <CurrentYear /> MentorLagbe. All rights reserved.</p>
          <p>Built for learners and educators in Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
}
