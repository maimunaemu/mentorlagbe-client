import { Logo } from "@/components/brand/Logo";
import Link from "next/link";

const footerGroups = [
  {
    title: "Platform",
    links: [
      ["Browse tuitions", "/tuitions"],
      ["How it works", "/#how-it-works"],
      ["Popular subjects", "/#popular-subjects"],
    ],
  },
  {
    title: "For the community",
    links: [
      ["Become a tutor", "/become-tutor"],
      ["Pricing", "/pricing"],
      ["Sign in", "/sign-in"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-base leading-7 text-[var(--muted)]">
              Smart tuition and mentorship for focused, confident learning.
            </p>
            <p className="mt-5 text-sm text-[var(--muted)]">
              Contact: details coming soon
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-bold text-[var(--charcoal)]">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-sm text-[var(--muted)] transition hover:text-[var(--brand-primary)]"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© MentorLagbe. All rights reserved.</p>
          <p>Social profiles: coming soon</p>
        </div>
      </div>
    </footer>
  );
}
