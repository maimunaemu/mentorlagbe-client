"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useDashboardSession } from "@/components/dashboard/DashboardShell";
import { Badge, EmptyState, SectionHeading, SkeletonTable } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import {
  cancelStudentApplication,
  getStudentApplications,
} from "@/lib/applications-api";
import {
  DashboardApiError,
  DashboardAuthenticationError,
  DashboardRecordsError,
} from "@/lib/dashboard-api";

const filters = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
];

const statusVariants = {
  pending: "warning",
  accepted: "success",
  rejected: "danger",
};

function applicationId(application) {
  return String(application._id);
}

function tuitionHref(application) {
  return `/tuitions/${encodeURIComponent(String(application.tuitionId))}`;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function formatFee(value) {
  return typeof value === "number" && Number.isFinite(value)
    ? `৳${value.toLocaleString("en-BD")}/month`
    : "Not listed";
}

function ApplicationStatus({ status }) {
  const label = status
    ? `${status[0].toUpperCase()}${status.slice(1)}`
    : "Unknown";
  return (
    <Badge variant={statusVariants[status] || "default"} className="capitalize">
      {label}
    </Badge>
  );
}

function ApplicationDetails({ application }) {
  return (
    <details className="min-w-0 text-sm">
      <summary className="w-fit cursor-pointer font-semibold text-[var(--brand-primary)] underline decoration-[var(--brand-lilac)] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]">
        Schedule and note
      </summary>
      <dl className="mt-3 grid gap-2 rounded-xl bg-[var(--surface)] p-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Preferred schedule
          </dt>
          <dd className="mt-0.5 break-words text-[var(--charcoal)]">
            {application.preferredSchedule || "Not provided"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Note
          </dt>
          <dd className="mt-0.5 break-words text-[var(--charcoal)]">
            {application.studentNote || "No note"}
          </dd>
        </div>
      </dl>
    </details>
  );
}

function ApplicationCard({ application, onCancel, canceling }) {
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
            {application.subject || "Subject not listed"}
          </p>
        </div>
        <ApplicationStatus status={application.status} />
      </div>

      <dl className="mt-4 grid min-w-0 grid-cols-2 gap-x-4 gap-y-3">
        <div className="min-w-0">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Tutor
          </dt>
          <dd className="mt-1 break-words text-sm font-medium text-[var(--charcoal)]">
            {application.tutorName || "Tutor"}
          </dd>
          <dd className="break-all text-xs text-[var(--muted)]">
            {application.tutorEmail || "Email not listed"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Monthly fee
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--charcoal)]">
            {formatFee(application.monthlyFee)}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Applied
          </dt>
          <dd className="mt-1 text-sm text-[var(--charcoal)]">
            {formatDate(application.appliedAt)}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <ApplicationDetails application={application} />
        {application.status === "pending" && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            loading={canceling}
            disabled={canceling}
            onClick={() => onCancel(application)}
            className="border-red-200 text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950"
          >
            Cancel
          </Button>
        )}
      </div>
    </article>
  );
}

function ApplicationsSkeleton() {
  return (
    <>
      <div className="hidden xl:block">
        <SkeletonTable rows={5} columns={7} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:hidden" role="status" aria-label="Loading applications">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            aria-hidden="true"
            className="h-52 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5"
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
      aria-label="Applications pages"
      className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4"
    >
      <p className="text-sm text-[var(--muted)]">
        Page {page} of {totalPages}
      </p>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </nav>
  );
}

export function StudentApplications() {
  const router = useRouter();
  const { accessToken } = useDashboardSession();
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [applications, setApplications] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [counts, setCounts] = useState({
    all: 0,
    pending: 0,
    accepted: 0,
    rejected: 0,
  });
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [cancelingId, setCancelingId] = useState(null);

  const refresh = useCallback(() => {
    setStatus("loading");
    setRetryCount((current) => current + 1);
  }, []);

  useEffect(() => {
    let active = true;
    getStudentApplications(accessToken, {
      status: statusFilter,
      page,
      limit: 10,
    })
      .then((result) => {
        if (!active) return;
        setApplications(result.applications);
        setTotal(result.total);
        setTotalPages(result.totalPages);
        setCounts(result.counts);
        setStatus("ready");
      })
      .catch((error) => {
        if (!active) return;
        if (error instanceof DashboardAuthenticationError) {
          router.replace("/sign-in");
          return;
        }
        setErrorMessage(
          error instanceof DashboardRecordsError ||
            error instanceof DashboardApiError
            ? error.message
            : "Your applications could not be loaded.",
        );
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [accessToken, page, retryCount, router, statusFilter]);

  async function handleCancel() {
    if (!selectedApplication) return;
    const id = applicationId(selectedApplication);
    setCancelingId(id);
    try {
      await cancelStudentApplication(accessToken, id);
      setApplications((current) =>
        current.filter((application) => applicationId(application) !== id),
      );
      setTotal((current) => Math.max(0, current - 1));
      setCounts((current) => ({
        ...current,
        all: Math.max(0, current.all - 1),
        pending: Math.max(0, current.pending - 1),
      }));
      toast.success("Application cancelled.");
      setSelectedApplication(null);
      if (applications.length === 1 && page > 1) {
        setPage((current) => current - 1);
      }
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      toast.error(
        error instanceof Error
          ? error.message
          : "The application could not be cancelled.",
      );
      if (error?.status === 409) refresh();
    } finally {
      setCancelingId(null);
    }
  }

  return (
    <section className="min-w-0 space-y-5">
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm sm:p-7">
        <SectionHeading
          eyebrow="Student dashboard"
          title="My Applications"
          subtitle="Track each tuition application, review tutor decisions, and manage pending requests."
        />
      </header>

      <div
        role="tablist"
        aria-label="Filter applications by status"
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
              setStatusFilter(filter.key);
              setPage(1);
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

      {status === "loading" && <ApplicationsSkeleton />}

      {status === "error" && (
        <section
          role="alert"
          className="rounded-2xl border border-red-200 bg-[var(--surface-card)] p-5 dark:border-red-900"
        >
          <p className="text-sm text-[var(--charcoal)]">{errorMessage}</p>
          <Button type="button" variant="secondary" onClick={refresh} className="mt-4">
            Retry
          </Button>
        </section>
      )}

      {status === "ready" && total === 0 && (
        <EmptyState
          title={statusFilter === "all" ? "No applications yet" : `No ${statusFilter} applications`}
          description="Browse approved tuition opportunities and apply to find the right tutor."
          action={
            <Button href="/tuitions" variant="secondary">
              Browse Tuitions
            </Button>
          }
        />
      )}

      {status === "ready" && applications.length > 0 && (
        <div className="min-w-0 space-y-4">
          <div className="hidden overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] shadow-sm xl:block">
            <table className="w-full table-fixed text-left">
              <thead className="bg-[var(--surface)] text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                <tr>
                  <th scope="col" className="w-[21%] px-4 py-3">Tuition</th>
                  <th scope="col" className="w-[12%] px-3 py-3">Subject</th>
                  <th scope="col" className="w-[18%] px-3 py-3">Tutor</th>
                  <th scope="col" className="w-[13%] px-3 py-3">Monthly fee</th>
                  <th scope="col" className="w-[14%] px-3 py-3">Applied</th>
                  <th scope="col" className="w-[11%] px-3 py-3">Status</th>
                  <th scope="col" className="w-[11%] px-3 py-3">Actions</th>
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
                      <div className="mt-2">
                        <ApplicationDetails application={application} />
                      </div>
                    </td>
                    <td className="break-words px-3 py-4 text-sm text-[var(--charcoal)]">
                      {application.subject || "Not listed"}
                    </td>
                    <td className="break-words px-3 py-4 text-sm text-[var(--charcoal)]">
                      <span className="block font-medium">{application.tutorName || "Tutor"}</span>
                      <span className="mt-1 block break-all text-xs text-[var(--muted)]">
                        {application.tutorEmail || "Email not listed"}
                      </span>
                    </td>
                    <td className="break-words px-3 py-4 text-sm text-[var(--charcoal)]">
                      {formatFee(application.monthlyFee)}
                    </td>
                    <td className="break-words px-3 py-4 text-sm text-[var(--charcoal)]">
                      {formatDate(application.appliedAt)}
                    </td>
                    <td className="px-3 py-4">
                      <ApplicationStatus status={application.status} />
                    </td>
                    <td className="px-3 py-4">
                      {application.status === "pending" && (
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          loading={cancelingId === applicationId(application)}
                          disabled={Boolean(cancelingId)}
                          onClick={() => setSelectedApplication(application)}
                          className="border-red-200 px-3 text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950"
                        >
                          Cancel
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:hidden">
            {applications.map((application) => (
              <ApplicationCard
                key={applicationId(application)}
                application={application}
                onCancel={setSelectedApplication}
                canceling={cancelingId === applicationId(application)}
              />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={(nextPage) => {
              setStatus("loading");
              setPage(nextPage);
            }}
            disabled={status === "loading" || Boolean(cancelingId)}
          />
          <p className="text-right text-xs text-[var(--muted)]">
            {total} {total === 1 ? "application" : "applications"}
          </p>
        </div>
      )}

      <Modal
        open={Boolean(selectedApplication)}
        onClose={() => {
          if (!cancelingId) setSelectedApplication(null);
        }}
        title="Cancel this application?"
        className="max-w-md"
      >
        <p className="text-sm leading-6 text-[var(--muted)]">
          This will remove your pending application for{" "}
          <span className="font-semibold text-[var(--charcoal)]">
            {selectedApplication?.tuitionTitle || "this tuition"}
          </span>
          .
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            disabled={Boolean(cancelingId)}
            onClick={() => setSelectedApplication(null)}
          >
            Keep application
          </Button>
          <Button
            type="button"
            loading={Boolean(cancelingId)}
            disabled={Boolean(cancelingId)}
            onClick={handleCancel}
            className="bg-red-700 hover:bg-red-800"
          >
            Cancel application
          </Button>
        </div>
      </Modal>
    </section>
  );
}
