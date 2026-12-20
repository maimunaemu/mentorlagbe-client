"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useDashboardSession } from "@/components/dashboard/DashboardShell";
import { Badge, EmptyState, SectionHeading, SkeletonTable } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import {
  getTutorApplications,
  getTutorTuitionOptions,
  updateTutorApplicationStatus,
} from "@/lib/applications-api";
import {
  DashboardApiError,
  DashboardAuthenticationError,
  DashboardRecordsError,
} from "@/lib/dashboard-api";

const LIMIT = 10;
const filters = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
];
const statusVariants = { pending: "warning", accepted: "success", rejected: "danger" };

function applicationId(application) {
  return String(application._id);
}
function tuitionHref(application) {
  return `/tuitions/${encodeURIComponent(String(application.tuitionId))}`;
}
function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeStyle: "short" }).format(date);
}
function formatFee(value) {
  return typeof value === "number" && Number.isFinite(value)
    ? `৳${value.toLocaleString("en-BD")}/month`
    : "Not listed";
}
function statusLabel(status) {
  return status ? `${status[0].toUpperCase()}${status.slice(1)}` : "Unknown";
}

function StatusBadge({ status }) {
  return (
    <Badge variant={statusVariants[status] || "default"} className="capitalize">
      {statusLabel(status)}
    </Badge>
  );
}

function ExpandableNote({ application }) {
  const [expanded, setExpanded] = useState(false);
  const note =
    typeof application.studentNote === "string" && application.studentNote.trim()
      ? application.studentNote
      : "No note provided.";
  const truncated = !expanded && note.length > 140 ? `${note.slice(0, 140)}…` : note;
  return (
    <div className="min-w-0">
      <p className="break-words text-sm text-[var(--charcoal)]">{truncated}</p>
      {note.length > 140 && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-1 text-xs font-semibold text-[var(--brand-primary)] underline decoration-[var(--brand-lilac)] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
        >
          {expanded ? "Show less" : "Show full note"}
        </button>
      )}
    </div>
  );
}

function ApplicantActions({ application, onDecide, updating, disabled }) {
  const busy = updating || disabled;
  const dangerClasses =
    "border-red-200 text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950";
  return (
    <div className="flex flex-wrap gap-2">
      {application.status !== "accepted" && (
        <Button
          type="button"
          size="sm"
          loading={updating}
          disabled={busy}
          onClick={() => onDecide(application, "accepted")}
        >
          Accept
        </Button>
      )}
      {application.status !== "rejected" && (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          loading={updating}
          disabled={busy}
          onClick={() => onDecide(application, "rejected")}
          className={dangerClasses}
        >
          Reject
        </Button>
      )}
    </div>
  );
}

function ApplicantCard({ application, onDecide, updatingId, anyUpdating }) {
  return (
    <article className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={tuitionHref(application)}
            className="break-words text-base font-semibold text-[var(--charcoal)] underline decoration-[var(--brand-lilac)] underline-offset-4 hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
          >
            {application.tuitionTitle || "Untitled tuition"}
          </Link>
          <p className="mt-1 break-words text-sm text-[var(--muted)]">
            {application.subject || "Subject not listed"} · {formatFee(application.monthlyFee)}
          </p>
        </div>
        <StatusBadge status={application.status} />
      </div>

      <dl className="mt-4 grid min-w-0 grid-cols-2 gap-x-4 gap-y-3">
        <div className="min-w-0">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Student</dt>
          <dd className="mt-1 break-words text-sm font-medium text-[var(--charcoal)]">
            {application.studentName || "Student"}
          </dd>
          <dd className="mt-0.5 break-all text-xs text-[var(--muted)]">
            {application.studentEmail || "Email not provided"}
          </dd>
          <dd className="mt-0.5 break-all text-xs text-[var(--muted)]">
            {application.studentPhone ? (
              <a href={`tel:${application.studentPhone}`} className="hover:text-[var(--brand-primary)]">
                {application.studentPhone}
              </a>
            ) : (
              "Phone not provided"
            )}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Applied</dt>
          <dd className="mt-1 text-sm text-[var(--charcoal)]">{formatDate(application.appliedAt)}</dd>
          <dt className="mt-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Preferred schedule
          </dt>
          <dd className="mt-1 break-words text-sm text-[var(--charcoal)]">
            {application.preferredSchedule || "Not provided"}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Note</dt>
          <dd className="mt-1">
            <ExpandableNote application={application} />
          </dd>
        </div>
      </dl>

      <div className="mt-4 border-t border-[var(--border)] pt-4">
        <ApplicantActions
          application={application}
          onDecide={onDecide}
          updating={updatingId === applicationId(application)}
          disabled={Boolean(anyUpdating)}
        />
      </div>
    </article>
  );
}

function ApplicantsSkeleton() {
  return (
    <>
      <div className="hidden xl:block">
        <SkeletonTable rows={5} columns={6} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:hidden" role="status" aria-label="Loading applicants">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            aria-hidden="true"
            className="h-64 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5"
          >
            <div className="h-5 w-3/4 rounded bg-[var(--lavender)]" />
            <div className="mt-3 h-4 w-1/2 rounded bg-[var(--lavender)]" />
            <div className="mt-8 h-4 w-2/3 rounded bg-[var(--lavender)]" />
            <div className="mt-3 h-4 w-1/3 rounded bg-[var(--lavender)]" />
          </div>
        ))}
      </div>
    </>
  );
}

function Pagination({ page, totalPages, onPageChange, disabled }) {
  if (totalPages <= 1) return null;
  return (
    <nav
      aria-label="Applicants pages"
      className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4"
    >
      <p className="text-sm text-[var(--muted)]">
        Page {page} of {totalPages}
      </p>
      <div className="flex gap-2">
        <Button type="button" variant="secondary" size="sm" disabled={disabled || page <= 1} onClick={() => onPageChange(page - 1)}>
          Previous
        </Button>
        <Button type="button" variant="secondary" size="sm" disabled={disabled || page >= totalPages} onClick={() => onPageChange(page + 1)}>
          Next
        </Button>
      </div>
    </nav>
  );
}

function parsePage(value) {
  const page = Number.parseInt(value || "1", 10);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function TutorApplicants() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { accessToken } = useDashboardSession();

  const rawStatus = searchParams.get("status") || "all";
  const statusFilter = filters.some((filter) => filter.key === rawStatus) ? rawStatus : "all";
  const tuitionId = searchParams.get("tuitionId") || "";
  const search = searchParams.get("search") || "";
  const page = parsePage(searchParams.get("page"));

  const [searchInput, setSearchInput] = useState(search);
  const lastWrittenSearchRef = useRef(search);
  const [applications, setApplications] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [counts, setCounts] = useState({ all: 0, pending: 0, accepted: 0, rejected: 0 });
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [pendingAction, setPendingAction] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [tuitionOptions, setTuitionOptions] = useState([]);

  const updateParams = useCallback(
    (updates) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === undefined || value === null || value === "" || value === "all" || value === 1) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      }
      if (updates.search !== undefined) lastWrittenSearchRef.current = updates.search || "";
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  // Keep the input in sync with back/forward navigation or cleared filters.
  useEffect(() => {
    if (search !== lastWrittenSearchRef.current) {
      lastWrittenSearchRef.current = search;
      setSearchInput(search);
    }
  }, [search]);

  // Debounced search -> URL (resets pagination).
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === search) return undefined;
    const timer = setTimeout(() => {
      setStatus("loading");
      updateParams({ search: trimmed, page: 1 });
    }, 350);
    return () => clearTimeout(timer);
  }, [search, searchInput, updateParams]);

  useEffect(() => {
    let active = true;
    getTutorTuitionOptions(accessToken)
      .then((options) => {
        if (active) setTuitionOptions(options);
      })
      .catch(() => {
        // Dropdown falls back to tuitions seen in loaded applicants.
      });
    return () => {
      active = false;
    };
  }, [accessToken]);

  const fetchApplications = useCallback(
    () =>
      getTutorApplications(accessToken, {
        status: statusFilter,
        tuitionId: tuitionId || undefined,
        search: search || undefined,
        page,
        limit: LIMIT,
      }),
    [accessToken, page, search, statusFilter, tuitionId],
  );

  const applyApplicationsResult = useCallback((result) => {
    setApplications(result.applications);
    setTotal(result.total);
    setTotalPages(result.totalPages);
    setCounts(result.counts);
    setStatus("ready");
  }, []);

  const handleLoadError = useCallback(
    (error, silent = false) => {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      if (!silent) {
        setErrorMessage(
          error instanceof DashboardRecordsError || error instanceof DashboardApiError
            ? error.message
            : "Your applicants could not be loaded.",
        );
        setStatus("error");
      }
    },
    [router],
  );

  const loadApplications = useCallback(
    ({ silent = false } = {}) =>
      fetchApplications()
        .then((result) => {
          applyApplicationsResult(result);
          return true;
        })
        .catch((error) => {
          handleLoadError(error, silent);
          return false;
        }),
    [applyApplicationsResult, fetchApplications, handleLoadError],
  );

  useEffect(() => {
    let active = true;
    fetchApplications()
      .then((result) => {
        if (active) applyApplicationsResult(result);
      })
      .catch((error) => {
        if (active) handleLoadError(error);
      });
    return () => {
      active = false;
    };
  }, [applyApplicationsResult, fetchApplications, handleLoadError, retryCount]);

  const tuitionSelectOptions = useMemo(() => {
    const byId = new Map();
    for (const option of tuitionOptions) byId.set(option.id, option);
    for (const application of applications) {
      const id = String(application.tuitionId || "");
      if (id && !byId.has(id)) {
        byId.set(id, { id, title: application.tuitionTitle || "Untitled tuition" });
      }
    }
    if (tuitionId && !byId.has(tuitionId)) {
      byId.set(tuitionId, { id: tuitionId, title: "Selected tuition" });
    }
    return [...byId.values()];
  }, [applications, tuitionId, tuitionOptions]);

  const hasActiveFilters = statusFilter !== "all" || Boolean(search) || Boolean(tuitionId);

  function applyStatusLocally(previous, updated) {
    const previousStatus = previous.status;
    const nextStatus = updated.status || pendingAction?.targetStatus;
    if (!nextStatus || previousStatus === nextStatus) return;

    setCounts((current) => ({
      ...current,
      all: current.all,
      [previousStatus]: Math.max(0, (current[previousStatus] || 0) - 1),
      [nextStatus]: (current[nextStatus] || 0) + 1,
    }));

    const leavesFilter = statusFilter !== "all" && statusFilter !== nextStatus;
    if (leavesFilter) {
      setApplications((current) =>
        current.filter((application) => applicationId(application) !== applicationId(previous)),
      );
      const nextTotal = Math.max(0, total - 1);
      setTotal(nextTotal);
      setTotalPages(Math.ceil(nextTotal / LIMIT));
    } else {
      setApplications((current) =>
        current.map((application) =>
          applicationId(application) === applicationId(previous)
            ? { ...application, ...updated }
            : application,
        ),
      );
    }
    return leavesFilter;
  }

  async function handleConfirmDecision() {
    if (!pendingAction || updatingId) return;
    const { application, targetStatus } = pendingAction;
    const id = applicationId(application);
    setUpdatingId(id);
    try {
      const updated = await updateTutorApplicationStatus(accessToken, id, {
        status: targetStatus,
        expectedStatus: application.status,
      });
      const leavesFilter = applyStatusLocally(application, updated);
      toast.success(
        targetStatus === "accepted"
          ? `${application.studentName || "Applicant"} accepted.`
          : `${application.studentName || "Applicant"} rejected.`,
      );
      setPendingAction(null);
      if (leavesFilter && applications.length === 1 && page > 1) {
        updateParams({ page: page - 1 });
      } else {
        // Silently reconcile counts/pagination with the server (no skeleton flash).
        loadApplications({ silent: true });
      }
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      toast.error(error instanceof Error ? error.message : "The applicant could not be updated.");
      setPendingAction(null);
      if (error?.status === 409) {
        loadApplications({ silent: true });
      }
    } finally {
      setUpdatingId(null);
    }
  }

  function clearFilters() {
    setStatus("loading");
    setSearchInput("");
    lastWrittenSearchRef.current = "";
    router.replace(pathname, { scroll: false });
  }

  const inputClasses =
    "h-11 w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] px-3.5 text-sm text-[var(--charcoal)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]";

  return (
    <section className="min-w-0 space-y-5">
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm sm:p-7">
        <SectionHeading
          eyebrow="Tutor dashboard"
          title="Applicants"
          subtitle="Review students who applied to your tuition posts, and accept or reject each application."
        />
      </header>

      <div className="grid min-w-0 gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-4 shadow-sm sm:p-5 lg:grid-cols-[1fr_16rem]">
        <div className="min-w-0">
          <label htmlFor="applicant-search" className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Search applicants
          </label>
          <input
            id="applicant-search"
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search by student, email, phone, or note…"
            className={`${inputClasses} mt-2`}
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="applicant-tuition" className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Tuition
          </label>
          <select
            id="applicant-tuition"
            value={tuitionId}
            onChange={(event) => {
              setStatus("loading");
              updateParams({ tuitionId: event.target.value, page: 1 });
            }}
            className={`${inputClasses} mt-2`}
          >
            <option value="">All my tuitions</option>
            {tuitionSelectOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Filter applicants by status"
        className="flex max-w-full gap-2 overflow-x-auto pb-1"
      >
        {filters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            role="tab"
            aria-selected={statusFilter === filter.key}
            onClick={() => {
              setStatus("loading");
              updateParams({ status: filter.key, page: 1 });
            }}
            className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
              statusFilter === filter.key
                ? "border-[var(--brand-primary)] bg-[var(--lavender)] text-[var(--brand-primary)]"
                : "border-[var(--border)] bg-[var(--surface-card)] text-[var(--muted)] hover:text-[var(--charcoal)]"
            }`}
          >
            {filter.label}
            <Badge className="px-2 py-0.5">{counts[filter.key]}</Badge>
          </button>
        ))}
      </div>

      {status === "loading" && <ApplicantsSkeleton />}

      {status === "error" && (
        <section
          role="alert"
          className="rounded-2xl border border-red-200 bg-[var(--surface-card)] p-5 dark:border-red-900"
        >
          <p className="text-sm text-[var(--charcoal)]">{errorMessage}</p>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setStatus("loading");
              setRetryCount((count) => count + 1);
            }}
            className="mt-4"
          >
            Retry
          </Button>
        </section>
      )}

      {status === "ready" && total === 0 && (
        <EmptyState
          title={hasActiveFilters ? "No matching applicants" : "No applicants yet"}
          description={
            hasActiveFilters
              ? "No applicants match the current search or filters. Try clearing them to see everyone."
              : "Applications submitted to your tuition posts will appear here."
          }
          action={
            hasActiveFilters ? (
              <Button type="button" variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            ) : (
              <Button href="/dashboard/tutor/my-tuitions" variant="secondary">
                View my tuitions
              </Button>
            )
          }
        />
      )}

      {status === "ready" && applications.length > 0 && (
        <div className="min-w-0 space-y-4">
          <div className="hidden overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] shadow-sm xl:block">
            <table className="w-full table-fixed text-left">
              <thead className="bg-[var(--surface)] text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                <tr>
                  <th scope="col" className="w-[18%] px-4 py-3">Tuition</th>
                  <th scope="col" className="w-[17%] px-3 py-3">Student</th>
                  <th scope="col" className="w-[22%] px-3 py-3">Schedule &amp; note</th>
                  <th scope="col" className="w-[12%] px-3 py-3">Applied</th>
                  <th scope="col" className="w-[11%] px-3 py-3">Status</th>
                  <th scope="col" className="w-[20%] px-3 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {applications.map((application) => (
                  <tr key={applicationId(application)} className="align-top">
                    <td className="break-words px-4 py-4">
                      <Link
                        href={tuitionHref(application)}
                        className="font-semibold text-[var(--charcoal)] underline decoration-[var(--brand-lilac)] underline-offset-4 hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                      >
                        {application.tuitionTitle || "Untitled tuition"}
                      </Link>
                      <span className="mt-1 block text-xs text-[var(--muted)]">
                        {application.subject || "Subject not listed"} · {formatFee(application.monthlyFee)}
                      </span>
                    </td>
                    <td className="break-words px-3 py-4 text-sm text-[var(--charcoal)]">
                      <span className="block font-medium">{application.studentName || "Student"}</span>
                      <span className="mt-1 block break-all text-xs text-[var(--muted)]">
                        {application.studentEmail || "Email not provided"}
                      </span>
                      <span className="mt-0.5 block break-all text-xs text-[var(--muted)]">
                        {application.studentPhone ? (
                          <a href={`tel:${application.studentPhone}`} className="hover:text-[var(--brand-primary)]">
                            {application.studentPhone}
                          </a>
                        ) : (
                          "Phone not provided"
                        )}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <p className="break-words text-sm text-[var(--charcoal)]">
                        {application.preferredSchedule || "Schedule not provided"}
                      </p>
                      <div className="mt-2">
                        <ExpandableNote application={application} />
                      </div>
                    </td>
                    <td className="break-words px-3 py-4 text-sm text-[var(--charcoal)]">
                      {formatDate(application.appliedAt)}
                    </td>
                    <td className="px-3 py-4">
                      <StatusBadge status={application.status} />
                    </td>
                    <td className="px-3 py-4">
                      <ApplicantActions
                        application={application}
                        onDecide={(app, target) => setPendingAction({ application: app, targetStatus: target })}
                        updating={updatingId === applicationId(application)}
                        disabled={Boolean(updatingId)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:hidden">
            {applications.map((application) => (
              <ApplicantCard
                key={applicationId(application)}
                application={application}
                onDecide={(app, target) => setPendingAction({ application: app, targetStatus: target })}
                updatingId={updatingId}
                anyUpdating={updatingId}
              />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={(nextPage) => {
              setStatus("loading");
              updateParams({ page: nextPage });
            }}
            disabled={status === "loading" || Boolean(updatingId)}
          />
          <p className="text-right text-xs text-[var(--muted)]">
            {total} {total === 1 ? "applicant" : "applicants"}
          </p>
        </div>
      )}

      <Modal
        open={Boolean(pendingAction)}
        onClose={() => {
          if (!updatingId) setPendingAction(null);
        }}
        title={
          pendingAction?.targetStatus === "accepted" ? "Accept this applicant?" : "Reject this applicant?"
        }
        className="max-w-md"
      >
        <p className="text-sm leading-6 text-[var(--muted)]">
          {pendingAction?.targetStatus === "accepted" ? "Accept " : "Reject "}
          <span className="font-semibold text-[var(--charcoal)]">
            {pendingAction?.application.studentName || "this student"}
          </span>{" "}
          for{" "}
          <span className="font-semibold text-[var(--charcoal)]">
            {pendingAction?.application.tuitionTitle || "this tuition"}
          </span>
          ? Their status will change from{" "}
          <span className="font-semibold text-[var(--charcoal)]">
            {statusLabel(pendingAction?.application.status)}
          </span>{" "}
          to{" "}
          <span className="font-semibold text-[var(--charcoal)]">
            {statusLabel(pendingAction?.targetStatus)}
          </span>
          .
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            disabled={Boolean(updatingId)}
            onClick={() => setPendingAction(null)}
          >
            Keep {statusLabel(pendingAction?.application.status).toLowerCase()}
          </Button>
          <Button
            type="button"
            loading={Boolean(updatingId)}
            disabled={Boolean(updatingId)}
            onClick={handleConfirmDecision}
            className={
              pendingAction?.targetStatus === "rejected" ? "bg-red-700 hover:bg-red-800" : undefined
            }
          >
            {pendingAction?.targetStatus === "accepted" ? "Accept applicant" : "Reject applicant"}
          </Button>
        </div>
      </Modal>
    </section>
  );
}
