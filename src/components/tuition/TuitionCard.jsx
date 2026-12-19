import Link from "next/link";
import { Badge } from "@/components/ui/Primitives";

export function TuitionCard({ tuition }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-[var(--border)] bg-[var(--surface-card)] transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-lilac)] hover:shadow-card">
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-[var(--lavender)]">
        <div className="absolute -right-10 -top-10 size-36 rounded-full border-[18px] border-white/30" />
        <div className="absolute -bottom-16 left-16 size-40 rounded-full border-[20px] border-white/20" />
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          <Badge className="bg-[var(--surface-card)]">{tuition.subject}</Badge>
          <Badge variant={tuition.mode === "Online" ? "info" : "default"}>
            {tuition.mode}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-card-title tracking-[-0.02em] text-[var(--charcoal)]">
          {tuition.title}
        </h3>
        <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
          <div className="flex gap-1">
            <dt className="font-semibold">Class</dt>
            <dd>{tuition.classLevel || "Not specified"}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="font-semibold">Mode</dt>
            <dd>{tuition.mode || "Not specified"}</dd>
          </div>
        </dl>
        <p className="mt-4 line-clamp-2 text-sm leading-6 text-[var(--muted)]">
          {tuition.description}
        </p>

        <div className="mt-auto border-t border-[var(--border)] pt-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[var(--muted)]">Monthly fee</p>
              <p className="mt-1 font-bold text-[var(--charcoal)]">
                {typeof tuition.monthlyFee === "number"
                  ? `৳${tuition.monthlyFee.toLocaleString("en-BD")}`
                  : "Not listed"}
              </p>
            </div>
            <Link
              href={`/tuitions/${tuition.id}`}
              className="shrink-0 rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-bold text-[var(--brand-primary)] transition hover:border-[var(--brand-lilac)] hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
            >
              View details
            </Link>
          </div>
          <p className="mt-3 truncate text-sm text-[var(--muted)]" title={tuition.tutorName || "Tutor not listed"}>
            <span className="font-semibold text-[var(--charcoal)]">Tutor: </span>
            {tuition.tutorName || "Not listed"}
          </p>
        </div>
      </div>
    </article>
  );
}
