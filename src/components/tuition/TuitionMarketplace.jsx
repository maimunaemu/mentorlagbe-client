"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MarketplaceTuitionCard } from "@/components/tuition/MarketplaceTuitionCard";

const subjects = ["Math", "Physics", "Programming", "IELTS"];
const classLevels = [
  ...Array.from({ length: 12 }, (_, index) => `Class ${index + 1}`),
  "SSC",
  "HSC",
  "O Level",
  "A Level",
  "University",
  "Admission Test",
];

function TuitionCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-card border border-[var(--border)] bg-white"
    >
      <div className="aspect-[16/7] animate-pulse bg-[var(--lavender)]" />
      <div className="space-y-4 p-5">
        <div className="h-5 w-4/5 animate-pulse rounded bg-[var(--lavender)]" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-[var(--lavender)]" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-[var(--lavender)]" />
        <div className="mt-8 h-10 animate-pulse rounded-full bg-[var(--lavender)]" />
      </div>
    </div>
  );
}

function TuitionResultsSkeleton() {
  return (
    <div
      aria-label="Loading tuition listings"
      aria-live="polite"
      className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <TuitionCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function TuitionMarketplaceSkeleton({ fullPage = false }) {
  if (!fullPage) return <TuitionResultsSkeleton />;

  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell">
        <div aria-hidden="true" className="animate-pulse">
          <div className="h-4 w-36 rounded bg-[var(--lavender)]" />
          <div className="mt-4 h-10 w-[min(100%,32rem)] rounded bg-[var(--lavender)]" />
          <div className="mt-3 h-5 w-[min(100%,38rem)] rounded bg-[var(--lavender)]" />
        </div>

        <div
          aria-hidden="true"
          className="mt-8 animate-pulse rounded-panel border border-[var(--border)] bg-white p-4 sm:p-6"
        >
          <div className="h-12 rounded-xl bg-[var(--lavender)]" />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="h-11 rounded-xl bg-[var(--lavender)]" />
            ))}
          </div>
        </div>

        <section className="mt-10">
          <div aria-hidden="true" className="mb-5 h-7 w-48 animate-pulse rounded bg-[var(--lavender)]" />
          <TuitionResultsSkeleton />
        </section>
      </div>
    </main>
  );
}

export function TuitionMarketplace({ initialFilters, result }) {
  const router = useRouter();
  const [filters, setFilters] = useState(initialFilters);
  const [searchText, setSearchText] = useState(initialFilters.search);
  const [isPending, startTransition] = useTransition();

  const applyFilters = useCallback(
    (nextFilters) => {
      const normalizedFilters = {
        search: nextFilters.search.trim(),
        subject: nextFilters.subject,
        classLevel: nextFilters.classLevel,
        mode: nextFilters.mode,
        page: nextFilters.page,
      };
      const query = new URLSearchParams();

      for (const field of ["search", "subject", "classLevel", "mode"]) {
        if (normalizedFilters[field]) query.set(field, normalizedFilters[field]);
      }
      if (normalizedFilters.page > 1) {
        query.set("page", String(normalizedFilters.page));
      }

      setFilters(normalizedFilters);
      const queryString = query.toString();
      startTransition(() =>
        router.replace(queryString ? `/tuitions?${queryString}` : "/tuitions", {
          scroll: false,
        }),
      );
    },
    [router, startTransition],
  );

  useEffect(() => {
    const normalizedSearch = searchText.trim();
    if (normalizedSearch === filters.search) return undefined;

    const timeoutId = setTimeout(() => {
      applyFilters({ ...filters, search: normalizedSearch, page: 1 });
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [searchText, filters, applyFilters]);

  const hasActiveFilters = Boolean(
    filters.search ||
      filters.subject ||
      filters.classLevel ||
      filters.mode ||
      searchText.trim(),
  );
  const availableSubjects = [
    ...new Set([
      ...subjects,
      ...result.tuitions.map((tuition) => tuition.subject).filter(Boolean),
      filters.subject,
    ]),
  ];
  const availableClassLevels = [
    ...new Set([
      ...classLevels,
      ...result.tuitions.map((tuition) => tuition.classLevel).filter(Boolean),
      filters.classLevel,
    ]),
  ];
  const selectedFilters = [
    filters.search && `Search: ${filters.search}`,
    filters.subject && `Subject: ${filters.subject}`,
    filters.classLevel && `Class: ${filters.classLevel}`,
    filters.mode && `Mode: ${filters.mode}`,
  ].filter(Boolean);

  function clearFilters() {
    setSearchText("");
    applyFilters({ search: "", subject: "", classLevel: "", mode: "", page: 1 });
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    applyFilters({ ...filters, search: searchText.trim(), page: 1 });
  }

  function handleRetry() {
    startTransition(() => router.refresh());
  }

  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.12em] text-[var(--brand-primary)]">
            TUITION MARKETPLACE
          </p>
          <h1 className="mt-3 text-page-title text-[var(--charcoal)]">
            Find the Right Tuition for You
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
            Explore approved opportunities by subject, class level, and learning
            mode to find a tuition that fits your needs.
          </p>
        </header>

        <section
          aria-label="Search and filter tuition listings"
          className="mt-7 rounded-panel border border-[var(--border)] bg-white p-4 shadow-sm sm:p-6"
        >
          <form
            role="search"
            onSubmit={handleSearchSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Search by tuition title or subject</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--muted)]"
              >
                <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                maxLength={100}
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search by tuition title or subject"
                className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-12 pr-4 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15"
              />
            </label>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--brand-primary)] px-6 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
            >
              Search
            </button>
          </form>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
            <label className="min-w-0">
              <span className="mb-1.5 block text-xs font-semibold text-[var(--charcoal)]">
                Subject
              </span>
              <select
                value={filters.subject}
                onChange={(event) =>
                  applyFilters({
                    ...filters,
                    subject: event.target.value,
                    page: 1,
                  })
                }
                className="h-11 w-full rounded-xl border border-[var(--border)] bg-white px-3 text-sm text-[var(--charcoal)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15"
              >
                <option value="">All subjects</option>
                {availableSubjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </label>

            <label className="min-w-0">
              <span className="mb-1.5 block text-xs font-semibold text-[var(--charcoal)]">
                Class level
              </span>
              <select
                value={filters.classLevel}
                onChange={(event) =>
                  applyFilters({
                    ...filters,
                    classLevel: event.target.value,
                    page: 1,
                  })
                }
                className="h-11 w-full rounded-xl border border-[var(--border)] bg-white px-3 text-sm text-[var(--charcoal)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15"
              >
                <option value="">All class levels</option>
                {availableClassLevels.map((classLevel) => (
                  <option key={classLevel} value={classLevel}>
                    {classLevel}
                  </option>
                ))}
              </select>
            </label>

            <label className="min-w-0">
              <span className="mb-1.5 block text-xs font-semibold text-[var(--charcoal)]">
                Mode
              </span>
              <select
                value={filters.mode}
                onChange={(event) =>
                  applyFilters({
                    ...filters,
                    mode: event.target.value,
                    page: 1,
                  })
                }
                className="h-11 w-full rounded-xl border border-[var(--border)] bg-white px-3 text-sm text-[var(--charcoal)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15"
              >
                <option value="">Online or offline</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </label>

            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              className="mt-auto inline-flex h-11 items-center justify-center rounded-xl border border-[var(--border)] px-4 text-sm font-semibold text-[var(--brand-primary)] transition hover:border-[var(--brand-lilac)] hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2 lg:col-span-1"
            >
              Clear filters
            </button>
          </div>

          {selectedFilters.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Selected filters">
              <span className="text-xs font-semibold text-[var(--muted)]">
                Applied:
              </span>
              {selectedFilters.map((selectedFilter) => (
                <span
                  key={selectedFilter}
                  className="rounded-full bg-[var(--lavender)] px-3 py-1 text-xs font-medium text-[var(--brand-plum)]"
                >
                  {selectedFilter}
                </span>
              ))}
            </div>
          )}
        </section>

        <section aria-labelledby="available-tuitions-heading" className="mt-9">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="available-tuitions-heading"
                className="text-section-title text-[var(--charcoal)]"
              >
                Available Tuitions
              </h2>
              {result.status === "success" &&
                Number.isSafeInteger(result.totalItems) && (
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {result.totalItems}{" "}
                    {result.totalItems === 1 ? "opportunity" : "opportunities"}
                  </p>
                )}
            </div>
            {isPending && (
              <p role="status" className="text-sm text-[var(--muted)]">
                Updating results…
              </p>
            )}
          </div>

          {isPending ? (
            <TuitionResultsSkeleton />
          ) : result.status === "error" ? (
            <div className="rounded-panel border border-[var(--border)] bg-white px-5 py-10 text-center sm:px-8">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[var(--lavender)] text-[var(--brand-primary)]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-6"
                >
                  <path
                    d="M12 8v4m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--charcoal)]">
                Tuition listings are temporarily unavailable
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                We couldn’t load the marketplace. Please try again.
              </p>
              <button
                type="button"
                onClick={handleRetry}
                className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
              >
                Retry
              </button>
            </div>
          ) : result.tuitions.length === 0 ? (
            <div className="rounded-panel border border-[var(--border)] bg-white px-5 py-10 text-center sm:px-8 sm:py-12">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[var(--lavender)] text-[var(--brand-primary)]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-6"
                >
                  <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--charcoal)]">
                No matching tuitions found
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[var(--muted)]">
                {hasActiveFilters
                  ? "Try adjusting your search or filters. New approved opportunities will appear here as they become available."
                  : "There are no approved and active tuition opportunities right now. Check back soon for new listings."}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex h-11 items-center justify-center rounded-full border border-[var(--border)] px-5 text-sm font-semibold text-[var(--brand-primary)] transition hover:border-[var(--brand-lilac)] hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <>
              {result.totalItems > 0 && (
                <p className="mb-4 text-xs text-[var(--muted)]">
                  Showing {(filters.page - 1) * 12 + 1}–
                  {(filters.page - 1) * 12 + result.tuitions.length} of{" "}
                  {result.totalItems} opportunities
                </p>
              )}
              <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {result.tuitions.map((tuition) => (
                  <MarketplaceTuitionCard key={tuition.id} tuition={tuition} />
                ))}
              </div>
              {result.totalPages > 1 && (
                <nav
                  aria-label="Tuition results pages"
                  className="mt-8 flex items-center justify-center gap-3"
                >
                  <button
                    type="button"
                    disabled={filters.page <= 1}
                    onClick={() =>
                      applyFilters({ ...filters, page: filters.page - 1 })
                    }
                    className="inline-flex h-10 items-center justify-center rounded-full border border-[var(--border)] px-4 text-sm font-semibold text-[var(--brand-primary)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-[var(--muted)]">
                    Page {filters.page} of {result.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={filters.page >= result.totalPages}
                    onClick={() =>
                      applyFilters({ ...filters, page: filters.page + 1 })
                    }
                    className="inline-flex h-10 items-center justify-center rounded-full border border-[var(--border)] px-4 text-sm font-semibold text-[var(--brand-primary)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
