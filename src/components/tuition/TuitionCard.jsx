import Link from "next/link";

export function TuitionCard({ tuition }) {
  const details = [
    tuition.classLevel,
    tuition.mode,
    tuition.location || null,
  ].filter(Boolean);

  return (
    <article className="group flex min-h-full flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-white transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-lilac)] hover:shadow-[0_18px_50px_rgba(72,35,92,0.10)]">
      <div className="relative h-44 overflow-hidden bg-[var(--lavender)]">
        <div className="absolute -right-10 -top-10 size-36 rounded-full border-[18px] border-white/55" />
        <div className="absolute bottom-5 left-5">
          <span className="inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[var(--brand-plum)] shadow-sm">
            {tuition.subject}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg font-bold leading-7 tracking-[-0.02em] text-[var(--charcoal)]">
          {tuition.title}
        </h3>
        <p className="mt-2 text-sm text-[var(--muted)]">
          {details.join(" • ") || "Learning opportunity"}
        </p>
        <p className="mt-4 line-clamp-2 text-sm leading-6 text-[var(--muted)]">
          {tuition.description}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-[var(--border)] pt-5">
          <div>
            <p className="text-xs text-[var(--muted)]">Monthly fee</p>
            <p className="mt-1 font-bold text-[var(--charcoal)]">
              {typeof tuition.monthlyFee === "number"
                ? `$${tuition.monthlyFee}`
                : "Not listed"}
            </p>
          </div>
          <Link
            href={`/tuitions/${tuition.id}`}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-bold text-[var(--brand-primary)] transition hover:border-[var(--brand-lilac)] hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
