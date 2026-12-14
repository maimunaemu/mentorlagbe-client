import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const footerLinks = [
  ["Home", "/"],
  ["Browse Tuitions", "/tuitions"],
  ["Pricing", "/pricing"],
  ["How It Works", "/#how-it-works"],
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-white">
      <div className="container-shell py-4 sm:py-10 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-[1.2fr_.8fr_1fr] lg:gap-10">
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <Logo />
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              Find guidance. Learn with confidence.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[var(--charcoal)]">Quick links</h2>
            <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2 lg:flex-col lg:gap-3">
              {footerLinks.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-xs text-[var(--muted)] transition hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] sm:text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[var(--charcoal)]">Contact</h2>
            <address className="mt-3 space-y-1 text-[11px] leading-4 not-italic text-[var(--muted)]">
              <p>Email: Coming soon</p>
              <p>Phone: Coming soon</p>
              <p>Location: Coming soon</p>
            </address>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-2 text-xs text-[var(--muted)]">
          <p>© MentorLagbe</p>
          <div
            role="group"
            aria-label="Social profiles coming soon"
            className="flex gap-1.5"
          >
            <span className="sr-only">Social profiles coming soon</span>
            <span
              role="img"
              aria-label="X profile coming soon"
              className="grid size-8 place-items-center rounded-full border border-[var(--border)] font-semibold text-[var(--brand-plum)]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-6.4L6.6 22H3.5l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2zm-1.1 18h1.7L8.3 3.9H6.5L17.8 20z" />
              </svg>
            </span>
            <span
              role="img"
              aria-label="Instagram profile coming soon"
              className="grid size-8 place-items-center rounded-full border border-[var(--border)] text-base text-[var(--brand-plum)]"
            >
              ◎
            </span>
            <span
              role="img"
              aria-label="LinkedIn profile coming soon"
              className="grid size-8 place-items-center rounded-full border border-[var(--border)] text-xs font-bold text-[var(--brand-plum)]"
            >
              in
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
