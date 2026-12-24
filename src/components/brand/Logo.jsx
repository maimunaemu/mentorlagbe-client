import Link from "next/link";

export function Logo({ compact = false, variant = "default" }) {
  return (
    <Link
      href="/"
      aria-label="MentorLagbe home"
      className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-4"
    >
      <span className="grid size-10 place-items-center rounded-[14px] bg-[var(--brand-plum)] shadow-[0_8px_20px_rgba(72,35,92,0.16)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="size-7"
          fill="none"
        >
          <path
            d="M10 12.25 20 7l10 5.25v15.5L20 33l-10-5.25v-15.5Z"
            fill="white"
            fillOpacity=".96"
          />
          <path
            d="m14.5 20.25 3.25 3.25 7.75-8"
            stroke="var(--brand-lilac)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className={`text-lg font-bold tracking-[-0.03em] ${variant === "onDark" ? "text-white" : "text-[var(--charcoal)]"}`}>
          Mentor<span className={variant === "onDark" ? "text-amber-300" : "text-[var(--brand-primary)]"}>Lagbe</span>
        </span>
      )}
    </Link>
  );
}
