"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  DashboardApiError,
  DashboardAuthenticationError,
  getVerifiedDashboardSession,
} from "@/lib/dashboard-api";
import { BookmarkError, addBookmark, getBookmarks, removeBookmark } from "@/lib/bookmarks-api";

const changedEvent = "mentorlagbe:bookmarks-changed";

// One shared session/bookmark fetch per page load, so every card on the page
// agrees on the filled-heart state without prop drilling through server cards.
let sessionPromise = null;
let bookmarksPromise = null;
let sharedIds = null;

function loadSession() {
  if (!sessionPromise) {
    sessionPromise = getVerifiedDashboardSession().catch((error) => {
      sessionPromise = null;
      throw error;
    });
  }
  return sessionPromise;
}

function loadBookmarks(accessToken) {
  if (!bookmarksPromise) {
    bookmarksPromise = getBookmarks(accessToken)
      .then((result) => {
        sharedIds = new Set(result.bookmarkIds.map(String));
        return result;
      })
      .catch((error) => {
        bookmarksPromise = null;
        throw error;
      });
  }
  return bookmarksPromise;
}

function broadcast(tuitionId, bookmarked) {
  if (sharedIds) {
    if (bookmarked) sharedIds.add(String(tuitionId));
    else sharedIds.delete(String(tuitionId));
  }
  window.dispatchEvent(
    new CustomEvent(changedEvent, {
      detail: { tuitionId: String(tuitionId), bookmarked, ids: sharedIds ? [...sharedIds] : [] },
    }),
  );
}

function HeartIcon({ filled }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.9 5c1.7 0 3.2.9 4.1 2.3C12.9 5.9 14.4 5 16.1 5c2.5 0 4.4 2 4.4 4.6 0 3.7-3.5 6.9-8.5 10.9Z" />
    </svg>
  );
}

export function BookmarkButton({ tuitionId, showLabel = false }) {
  const router = useRouter();
  const busyRef = useRef(false);
  const [session, setSession] = useState(null);
  const [signedOut, setSignedOut] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [busy, setBusy] = useState(false);
  const id = String(tuitionId);

  useEffect(() => {
    let active = true;
    loadSession()
      .then(async (verified) => {
        if (verified.user.role !== "student") return;
        const result = await loadBookmarks(verified.accessToken);
        if (!active) return;
        setSession(verified);
        setBookmarked(result.bookmarkIds.map(String).includes(id));
      })
      .catch((error) => {
        if (!active) return;
        if (error instanceof DashboardAuthenticationError) setSignedOut(true);
      });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    function onChanged(event) {
      const detail = event.detail;
      if (!detail || String(detail.tuitionId) !== id) return;
      setBookmarked(Boolean(detail.bookmarked));
    }
    window.addEventListener(changedEvent, onChanged);
    return () => window.removeEventListener(changedEvent, onChanged);
  }, [id]);

  async function handleToggle() {
    if (!session || busyRef.current) return;
    const wasBookmarked = bookmarked;
    const next = !wasBookmarked;
    busyRef.current = true;
    setBusy(true);
    setBookmarked(next);
    broadcast(id, next);
    try {
      if (next) await addBookmark(session.accessToken, id);
      else await removeBookmark(session.accessToken, id);
      broadcast(id, next);
      toast.success(next ? "Saved to your bookmarks." : "Removed from your bookmarks.");
    } catch (error) {
      setBookmarked(wasBookmarked);
      broadcast(id, wasBookmarked);
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      if (error instanceof BookmarkError && error.status === 409) {
        toast.error("Free plan allows 5 saved tuitions.", {
          action: {
            label: "Upgrade to Pro",
            onClick: () => router.push("/pricing"),
          },
        });
        return;
      }
      toast.error(
        error instanceof Error && error instanceof DashboardApiError
          ? "Bookmarks are temporarily unavailable. Please try again."
          : error instanceof Error
            ? error.message
            : "Your bookmark could not be updated.",
      );
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  if (signedOut) {
    return (
      <Link
        href="/sign-in"
        aria-label="Sign in to save this tuition"
        title="Sign in to save this tuition"
        className="grid size-10 shrink-0 place-items-center rounded-full bg-white/95 text-[var(--brand-plum)] shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
      >
        <HeartIcon filled={false} />
        {showLabel && <span className="sr-only">Save</span>}
      </Link>
    );
  }

  // Tutors/admins and transient session errors: no bookmark affordance.
  if (!session) return null;

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={busy}
      aria-pressed={bookmarked}
      aria-label={bookmarked ? "Remove this tuition from saved" : "Save this tuition"}
      title={bookmarked ? "Saved — click to remove" : "Save this tuition"}
      className={`grid size-10 shrink-0 place-items-center rounded-full shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] disabled:opacity-60 ${
        bookmarked
          ? "bg-[var(--brand-primary)] text-white"
          : "bg-white/95 text-[var(--brand-plum)] hover:bg-white"
      } ${showLabel ? "flex h-11 w-auto gap-2 px-4 text-sm font-semibold" : ""}`}
    >
      <HeartIcon filled={bookmarked} />
      {showLabel && <span>{bookmarked ? "Saved" : "Save"}</span>}
    </button>
  );
}
