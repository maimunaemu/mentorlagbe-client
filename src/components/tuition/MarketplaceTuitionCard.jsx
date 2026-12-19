"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function getSafeImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;

  const imageUrl = value.trim();
  if (imageUrl.startsWith("/") && !imageUrl.startsWith("//")) return imageUrl;

  try {
    const parsedUrl = new URL(imageUrl);
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:"
      ? imageUrl
      : null;
  } catch {
    return null;
  }
}

export function MarketplaceTuitionCard({ tuition }) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = getSafeImageUrl(tuition.bannerImage);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-[var(--border)] bg-[var(--surface-card)] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-lilac)] hover:shadow-card">
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[var(--lavender)]">
        {imageUrl && !imageFailed ? (
          <Image
            src={imageUrl}
            alt={`Banner for ${tuition.title}`}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover"
            unoptimized
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[var(--brand-plum)] via-[var(--brand-primary)] to-[var(--brand-lilac)]"
          >
            <div className="absolute -right-10 -top-14 size-48 rounded-full border-[24px] border-white/15" />
            <div className="absolute -bottom-16 left-12 size-48 rounded-full border-[24px] border-white/15" />
            <span className="absolute bottom-4 left-5 text-sm font-semibold text-white/90">
              MentorLagbe
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 max-w-[calc(100%-2rem)] truncate rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[var(--brand-plum)] shadow-sm">
          {tuition.subject}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-14 text-card-title tracking-[-0.02em] text-[var(--charcoal)]">
          {tuition.title}
        </h3>

        <dl className="mt-4 flex-1 space-y-3 text-sm">
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-[var(--muted)]">Class level</dt>
            <dd className="line-clamp-1 text-right font-medium text-[var(--charcoal)]">
              {tuition.classLevel || "Not specified"}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-[var(--muted)]">Mode</dt>
            <dd className="font-medium text-[var(--charcoal)]">
              {tuition.mode || "Not specified"}
            </dd>
          </div>
          {tuition.mode === "Offline" && tuition.location && (
            <div className="flex items-start justify-between gap-3">
              <dt className="shrink-0 text-[var(--muted)]">Location</dt>
              <dd
                className="line-clamp-1 text-right font-medium text-[var(--charcoal)]"
                title={tuition.location}
              >
                {tuition.location}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-5 border-t border-[var(--border)] pt-4">
          <p
            className="truncate text-sm text-[var(--muted)]"
            title={tuition.tutorName || "Tutor not listed"}
          >
            <span className="font-semibold text-[var(--charcoal)]">Tutor: </span>
            {tuition.tutorName || "Not listed"}
          </p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[var(--muted)]">Monthly fee</p>
              <p className="mt-0.5 truncate font-bold text-[var(--charcoal)]">
                {typeof tuition.monthlyFee === "number"
                  ? `৳${tuition.monthlyFee.toLocaleString("en-BD")}`
                  : "Not listed"}
              </p>
            </div>
            <Link
              href={`/tuitions/${tuition.id}`}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-primary)] px-4 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
            >
              View details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
