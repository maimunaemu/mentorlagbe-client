import { Logo } from "@/components/brand/Logo";

const footerGroups = [
  {
    title: "Platform",
    links: [
      ["Find tutors", "#find-tutors"],
      ["Explore tuitions", "#explore"],
      ["How it works", "#how-it-works"],
    ],
  },
  {
    title: "Community",
    links: [
      ["Become a tutor", "#get-started"],
      ["Become a mentor", "#get-started"],
      ["Learning resources", "#resources"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
              A thoughtful learning marketplace for private tuition and focused mentorship.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-bold text-[var(--charcoal)]">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-sm text-[var(--muted)] transition hover:text-[var(--brand-primary)]"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="text-sm font-bold text-[var(--charcoal)]">Account</h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="#login" className="text-sm text-[var(--muted)] transition hover:text-[var(--brand-primary)]">
                    Sign in
                  </a>
                </li>
                <li>
                  <a href="#get-started" className="text-sm text-[var(--muted)] transition hover:text-[var(--brand-primary)]">
                    Create account
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© MentorLagbe. All rights reserved.</p>
          <p>Learn clearly. Grow confidently.</p>
        </div>
      </div>
    </footer>
  );
}
