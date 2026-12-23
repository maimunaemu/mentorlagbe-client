"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDashboardSession } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/Button";
import {
  DashboardApiError,
  DashboardAuthenticationError,
  DashboardRecordsError,
  getDashboardRecords,
} from "@/lib/dashboard-api";

function readField(record, path) {
  return path.split(".").reduce((value, segment) => value?.[segment], record);
}

function formatField(value, format) {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }
  if (format === "date") {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Date unavailable";
    return new Intl.DateTimeFormat("en-BD", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  }
  if (typeof value === "object") return "Not provided";
  return String(value);
}

function getRecordId(record, index) {
  if (!record || typeof record !== "object") return `record-${index}`;
  return String(record.id || record._id || index);
}

export function DashboardRecords({
  title,
  description,
  endpoint,
  collectionKey,
  fields,
  emptyTitle,
  emptyDescription,
  actionHref,
  actionLabel,
  paginated = false,
}) {
  const { accessToken } = useDashboardSession();
  const router = useRouter();
  const [records, setRecords] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    totalPages: 1,
  });

  useEffect(() => {
    let active = true;
    getDashboardRecords(accessToken, endpoint, collectionKey, {
      page: paginated ? page : undefined,
      includePagination: paginated,
    })
      .then((result) => {
        if (!active) return;
        if (paginated) {
          setRecords(result.records);
          setPagination(result);
        } else {
          setRecords(result);
        }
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
            : "Dashboard information could not be loaded.",
        );
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [accessToken, collectionKey, endpoint, page, paginated, retryCount, router]);

  function changePage(nextPage) {
    if (nextPage < 1 || nextPage > pagination.totalPages || nextPage === page) {
      return;
    }
    setStatus("loading");
    setPage(nextPage);
  }

  const pageNumbers = Array.from(
    { length: pagination.totalPages },
    (_, index) => index + 1,
  );

  return (
    <section className="space-y-5">
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
          Dashboard
        </p>
        <h1 className="mt-2 text-xl font-semibold text-[var(--charcoal)] sm:text-2xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          {description}
        </p>
      </header>

      {status === "loading" && (
        <div
          role="status"
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] px-5 py-8 text-center text-sm text-[var(--muted)]"
        >
          <span className="mx-auto mb-3 block size-6 animate-spin rounded-full border-2 border-[var(--brand-lilac)] border-t-[var(--brand-primary)]" />
          Loading your information…
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 text-sm text-[var(--muted)]"
        >
          <p>{errorMessage}</p>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setStatus("loading");
              setRetryCount((count) => count + 1);
            }}
            className="mt-4"
          >
            Try again
          </Button>
        </div>
      )}

      {status === "ready" && records.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-card)] px-5 py-12 text-center">
          <h2 className="text-base font-semibold text-[var(--charcoal)]">
            {emptyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[var(--muted)]">
            {emptyDescription}
          </p>
          {actionHref && actionLabel && (
            <Button href={actionHref} variant="secondary" className="mt-5">
              {actionLabel}
            </Button>
          )}
        </div>
      )}

      {status === "ready" && records.length > 0 && (
        <div className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-2">
            {records.map((record, index) => (
              <article
                key={getRecordId(record, index)}
                className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm"
              >
                <dl className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                  {fields.map((field) => (
                    <div key={field.key} className="min-w-0">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                        {field.label}
                      </dt>
                      <dd className="mt-1 break-words text-sm font-medium text-[var(--charcoal)]">
                        {formatField(readField(record, field.key), field.format)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          {paginated && pagination.totalPages > 1 && (
            <nav
              aria-label={`${title} pagination`}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-4"
            >
              <p className="text-sm text-[var(--muted)]">
                Page {pagination.page} of {pagination.totalPages} · {pagination.total} users
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={page === 1}
                  onClick={() => changePage(page - 1)}
                >
                  Previous
                </Button>
                {pageNumbers.map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    aria-current={pageNumber === page ? "page" : undefined}
                    onClick={() => changePage(pageNumber)}
                    className={`size-10 rounded-full text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                      pageNumber === page
                        ? "bg-[var(--brand-primary)] text-white"
                        : "border border-[var(--border)] text-[var(--charcoal)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}
                <Button
                  type="button"
                  variant="secondary"
                  disabled={page === pagination.totalPages}
                  onClick={() => changePage(page + 1)}
                >
                  Next
                </Button>
              </div>
            </nav>
          )}
        </div>
      )}
    </section>
  );
}
