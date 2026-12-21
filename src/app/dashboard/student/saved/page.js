"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { MarketplaceTuitionCard } from "@/components/tuition/MarketplaceTuitionCard";
import { useDashboardSession } from "@/components/dashboard/DashboardShell";
import { DashboardApiError, DashboardAuthenticationError } from "@/lib/dashboard-api";
import { getBookmarks, removeBookmark } from "@/lib/bookmarks-api";

function SavedSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="h-[430px] animate-pulse rounded-card border border-[var(--border)] bg-[var(--surface-card)]" />
      ))}
    </div>
  );
}

export default function SavedTuitionsPage() {
  const { user, accessToken } = useDashboardSession();
  const [status, setStatus] = useState("loading");
  const [summary, setSummary] = useState(null);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      setSummary(await getBookmarks(accessToken));
      setStatus("ready");
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) return;
      setStatus("error");
    }
  }, [accessToken]);

  useEffect(() => {
    const timeoutId = setTimeout(load, 0);
    return () => clearTimeout(timeoutId);
  }, [load]);

  async function handleRemove(tuitionId) {
    try {
      const next = await removeBookmark(accessToken, String(tuitionId));
      setSummary(next);
      toast.success("Removed from your saved tuitions.");
    } catch (error) {
      toast.error(error instanceof DashboardApiError ? "Saved tuitions are temporarily unavailable." : "Could not remove this tuition.");
    }
  }

  if (status === "loading") return <SavedSkeleton />;
  if (status === "error") return (
    <section className="rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-8 text-center">
      <h1 className="text-xl font-semibold text-[var(--charcoal)]">Saved tuitions are unavailable</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">We could not load your saved tuitions.</p>
      <button type="button" onClick={load} className="mt-5 rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white">Retry</button>
    </section>
  );

  const isPro = user.plan?.toLowerCase() === "pro";
  const tuitions = summary?.bookmarks || [];
  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] text-[var(--brand-primary)]">YOUR SHORTLIST</p>
          <h1 className="mt-2 text-section-title text-[var(--charcoal)]">Saved tuitions</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Keep the opportunities you want to revisit close by.</p>
        </div>
        <p className="rounded-full bg-[var(--lavender)] px-4 py-2 text-sm font-semibold text-[var(--brand-plum)]">
          {isPro ? `${summary.used} saved · Pro unlimited` : `${summary.used} of 5 used`}
        </p>
      </div>
      {tuitions.length === 0 ? (
        <div className="mt-8 rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-8 text-center sm:p-12">
          <h2 className="text-lg font-semibold text-[var(--charcoal)]">Nothing saved yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">Tap the heart on a tuition listing to keep it here for later.</p>
          <Link href="/tuitions" className="mt-5 inline-flex rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white">Browse Tuitions</Link>
        </div>
      ) : (
        <div className="mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tuitions.map((tuition) => (
            <div key={tuition.id} className="relative h-full">
              <MarketplaceTuitionCard tuition={tuition} />
              <button type="button" onClick={() => handleRemove(tuition.id)} className="absolute bottom-5 left-5 rounded-full border border-[var(--border)] bg-[var(--surface-card)] px-3 py-2 text-xs font-semibold text-[var(--brand-primary)] shadow-sm hover:bg-[var(--lavender)]">Remove</button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
