"use client";

import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { getSafeImageUrl } from "@/lib/safe-image-url";
import { BookmarkButton } from "@/components/tuition/BookmarkButton";

const subjectTones = {
  math: "from-violet-600 via-indigo-600 to-fuchsia-600",
  mathematics: "from-violet-600 via-indigo-600 to-fuchsia-600",
  physics: "from-blue-600 via-indigo-600 to-violet-600",
  programming: "from-fuchsia-700 via-violet-600 to-indigo-600",
  ielts: "from-rose-600 via-fuchsia-600 to-violet-600",
  chemistry: "from-emerald-700 via-teal-600 to-cyan-600",
  accounting: "from-amber-600 via-orange-500 to-rose-500",
  english: "from-pink-600 via-rose-500 to-amber-400",
  biology: "from-green-700 via-emerald-600 to-teal-500",
};

function getTutorInitials(name) {
  if (!name) return "T";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();
}

export function TuitionCard({ tuition }) {
  const subject = tuition.subject || "Tuition";
  const tutorName = tuition.tutorName || "Tutor not listed";
  const bannerImage = getSafeImageUrl(tuition.bannerImage);
  const [imageFailed, setImageFailed] = useState(false);
  const tone =
    subjectTones[subject.toLowerCase()] ||
    "from-violet-600 via-purple-600 to-fuchsia-600";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-[var(--border)] bg-[var(--surface-card)] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-lilac)] hover:shadow-card">
      <div
        className={`home-image-zoom relative aspect-[16/9] shrink-0 overflow-hidden bg-gradient-to-br ${tone}`}
      >
        <div className="absolute right-4 top-4 z-10">
          <BookmarkButton tuitionId={tuition.id} />
        </div>
        {bannerImage && !imageFailed ? (
          <Image
            src={bannerImage}
            alt=""
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover"
            unoptimized
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <>
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-14 size-44 rounded-full border-[22px] border-white/15"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 left-1/3 size-48 rounded-full border-[26px] border-white/10"
            />
            <div className="relative flex h-full items-center justify-between gap-3 px-5 pb-12 pt-5 text-white sm:px-6">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-white/25 bg-white/15 shadow-lg backdrop-blur-sm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-8"
                  fill="none"
                >
                  <path
                    d="M12 7.5c-2-1.6-4.8-2.1-8-1.6v11.2c3.2-.5 6-.1 8 1.5m0-11.1c2-1.6 4.8-2.1 8-1.6v11.2c-3.2-.5-6-.1-8 1.5m0-11.1v11.1"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 9.5c1.2-.1 2.2 0 3 .4m7-.4c-1.2-.1-2.2 0-3 .4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="max-w-[65%] text-right font-heading text-lg font-bold leading-tight text-white/90 drop-shadow sm:text-xl">
                {subject}
              </span>
            </div>
          </>
        )}
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          <Badge className="bg-gradient-to-r from-violet-700 to-fuchsia-600 text-white shadow-sm">
            {subject}
          </Badge>
          <Badge
            className={
              tuition.mode === "Online"
                ? "bg-white/95 text-indigo-800"
                : "bg-white/95 text-slate-800"
            }
          >
            {tuition.mode || "Mode not listed"}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-14 text-card-title tracking-[-0.02em] text-[var(--charcoal)]">
          {tuition.title}
        </h3>
        <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
          <div className="flex gap-1">
            <dt className="font-semibold">Class</dt>
            <dd>{tuition.classLevel || "Not specified"}</dd>
          </div>
        </dl>
        <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-[var(--muted)]">
          {tuition.description || "Explore the tuition details to learn more."}
        </p>

        <div className="mt-auto border-t border-[var(--border)] pt-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[var(--muted)]">Monthly fee</p>
              <p className="mt-1 text-lg font-bold text-[var(--brand-primary)]">
                {typeof tuition.monthlyFee === "number"
                  ? `৳${tuition.monthlyFee.toLocaleString("en-BD")}`
                  : "Not listed"}
              </p>
            </div>
            <Button
              href={`/tuitions/${tuition.id}`}
              variant="secondary"
              size="sm"
              className="shrink-0"
            >
              View Details
            </Button>
          </div>
          <div className="mt-4 flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--lavender)] text-xs font-bold text-[var(--brand-primary)]">
              {getTutorInitials(tuition.tutorName)}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-[var(--charcoal)]" title={tutorName}>
                {tutorName}
              </span>
              <span className="block text-xs text-[var(--muted)]">Tutor</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
