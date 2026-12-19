"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDashboardSession } from "@/components/dashboard/DashboardShell";
import {
  AdminModerationError,
  DashboardApiError,
  DashboardAuthenticationError,
  getAdminTuitions,
  moderateAdminTuition,
} from "@/lib/dashboard-api";

function formatSubmissionDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function TuitionDetails({ tuition }) {
  const details = [
    ["Subject", tuition.subject],
    ["Class level", tuition.classLevel],
    ["Tutor", tuition.tutorName],
    ["Tutor email", tuition.tutorEmail],
    ["Mode", tuition.mode],
    ["Location", tuition.location || "Not specified"],
    ["Monthly fee", `৳${Number(tuition.monthlyFee).toLocaleString("en-BD")}`],
    ["Days per week", tuition.daysPerWeek],
    ["Submission date", formatSubmissionDate(tuition.createdAt)],
    ["Current status", tuition.approvalStatus],
  ];

  return (
    <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
      {details.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            {label}
          </dt>
          <dd className="mt-1 break-words text-sm font-medium text-[var(--charcoal)]">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Toast({ notice, onDismiss }) {
  if (!notice) return null;

  return (
    <div
      role={notice.type === "error" ? "alert" : "status"}
      aria-live={notice.type === "error" ? "assertive" : "polite"}
      className={`fixed bottom-4 right-4 z-[70] flex max-w-[calc(100vw-2rem)] items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg sm:bottom-6 sm:right-6 ${
        notice.type === "error"
          ? "border-red-200 bg-[var(--surface-card)] text-red-800 dark:border-red-900 dark:text-red-300"
          : "border-emerald-200 bg-[var(--surface-card)] text-emerald-800 dark:border-emerald-900 dark:text-emerald-300"
      }`}
    >
      <p className="font-medium">{notice.message}</p>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onDismiss}
        className="grid size-6 shrink-0 place-items-center rounded text-current/70 hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
      >
        ×
      </button>
    </div>
  );
}

export default function AdminTuitionsManagement() {
  const { user, accessToken } = useDashboardSession();
  const router = useRouter();
  const [tuitions, setTuitions] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [processing, setProcessing] = useState({});
  const [notice, setNotice] = useState(null);
  const [activeStatus, setActiveStatus] = useState("pending");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (user.role !== "admin") return undefined;
    let active = true;

    getAdminTuitions(accessToken)
      .then((results) => {
        if (!active) return;
        setTuitions(results);
        setStatus("ready");
      })
      .catch((error) => {
        if (!active) return;
        if (error instanceof DashboardAuthenticationError) {
          router.replace("/sign-in");
          return;
        }
        setErrorMessage(
          error instanceof AdminModerationError ||
            error instanceof DashboardApiError
            ? error.message
            : "Pending tuition posts could not be loaded.",
        );
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [accessToken, retryCount, router, user.role]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(null), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  async function handleDecision(tuition, decision) {
    setProcessing((current) => ({ ...current, [tuition.id]: decision }));
    try {
      const updatedTuition = await moderateAdminTuition(
        accessToken,
        tuition.id,
        decision,
      );
      setTuitions((current) =>
        current.map((item) =>
          item.id === tuition.id ? { ...item, ...updatedTuition } : item,
        ),
      );
      setNotice({
        type: "success",
        message:
          decision === "approve"
            ? "Tuition post approved."
            : "Tuition post rejected.",
      });
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      setNotice({
        type: "error",
        message:
          error instanceof AdminModerationError ||
          error instanceof DashboardApiError
            ? error.message
            : "The moderation request failed. Please try again.",
      });
    } finally {
      setProcessing((current) => {
        const next = { ...current };
        delete next[tuition.id];
        return next;
      });
    }
  }

  if (user.role !== "admin") {
    return (
      <section
        role="alert"
        className="rounded-2xl border border-red-200 bg-[var(--surface-card)] p-6 text-sm text-red-800 dark:border-red-900 dark:text-red-300"
      >
        Your account is not authorized to manage tuition posts.
      </section>
    );
  }

  const statuses = ["pending", "approved", "rejected"];
  const statusCounts = Object.fromEntries(
    statuses.map((statusValue) => [
      statusValue,
      tuitions.filter((tuition) => tuition.approvalStatus === statusValue)
        .length,
    ]),
  );
  const visibleTuitions = tuitions.filter(
    (tuition) => tuition.approvalStatus === activeStatus,
  );

  return (
    <section className="space-y-5">
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
          Admin moderation
        </p>
        <h1 className="mt-2 text-xl font-semibold text-[var(--charcoal)] sm:text-2xl">
          Tuition review
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          Review newly submitted tuition posts and decide whether they can
          appear in Browse Tuitions.
        </p>
      </header>

      {status === "ready" && (
        <nav
          aria-label="Filter tuition posts by review status"
          className="flex flex-wrap gap-2"
        >
          {statuses.map((statusValue) => {
            const label =
              statusValue.charAt(0).toUpperCase() + statusValue.slice(1);
            return (
              <button
                key={statusValue}
                type="button"
                aria-pressed={activeStatus === statusValue}
                onClick={() => setActiveStatus(statusValue)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                  activeStatus === statusValue
                    ? "border-[var(--brand-primary)] bg-[var(--lavender)] text-[var(--brand-plum)]"
                    : "border-[var(--border)] bg-[var(--surface-card)] text-[var(--muted)] hover:bg-[var(--surface)]"
                }`}
              >
                {label}
                <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-xs">
                  {statusCounts[statusValue]}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      {status === "loading" && (
        <div
          role="status"
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] px-5 py-8 text-center text-sm text-[var(--muted)]"
        >
          <span className="mx-auto mb-3 block size-6 animate-spin rounded-full border-2 border-[var(--brand-lilac)] border-t-[var(--brand-primary)]" />
          Loading tuition posts awaiting review…
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-[var(--surface-card)] p-5 text-sm text-red-800 dark:border-red-900 dark:text-red-300"
        >
          <p>{errorMessage}</p>
          <button
            type="button"
            onClick={() => {
              setStatus("loading");
              setRetryCount((count) => count + 1);
            }}
            className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-[var(--brand-primary)] px-4 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </div>
      )}

      {status === "ready" && visibleTuitions.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-card)] px-5 py-12 text-center">
          <h2 className="text-base font-semibold text-[var(--charcoal)]">
            No {activeStatus} tuition posts
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {activeStatus === "pending"
              ? "Newly submitted posts awaiting review will appear here."
              : `Tuition posts marked ${activeStatus} will appear here.`}
          </p>
        </div>
      )}

      {status === "ready" && visibleTuitions.length > 0 && (
        <div className="space-y-4">
          {visibleTuitions.map((tuition) => {
            const currentDecision = processing[tuition.id];
            return (
              <article
                key={tuition.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <span className="inline-flex rounded-full bg-[var(--lavender)] px-2.5 py-1 text-xs font-semibold capitalize text-[var(--brand-plum)]">
                      {tuition.approvalStatus}
                    </span>
                    <h2 className="mt-3 break-words text-lg font-semibold text-[var(--charcoal)]">
                      {tuition.title}
                    </h2>
                  </div>
                  {activeStatus === "pending" && (
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        disabled={Boolean(currentDecision)}
                        onClick={() => handleDecision(tuition, "approve")}
                        className="inline-flex min-h-10 items-center justify-center rounded-full bg-[var(--brand-primary)] px-4 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {currentDecision === "approve"
                          ? "Approving…"
                          : "Approve"}
                      </button>
                      <button
                        type="button"
                        disabled={Boolean(currentDecision)}
                        onClick={() => handleDecision(tuition, "reject")}
                        className="inline-flex min-h-10 items-center justify-center rounded-full border border-red-200 bg-[var(--surface-card)] px-4 text-sm font-semibold text-red-700 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950"
                      >
                        {currentDecision === "reject"
                          ? "Rejecting…"
                          : "Reject"}
                      </button>
                    </div>
                  )}
                </div>

                <TuitionDetails tuition={tuition} />
                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                    Description
                  </h3>
                  <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[var(--charcoal)]">
                    {tuition.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Toast notice={notice} onDismiss={() => setNotice(null)} />
    </section>
  );
}
