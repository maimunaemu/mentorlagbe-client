"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

const subjects = [
  "Math",
  "Physics",
  "Programming",
  "IELTS",
  "Chemistry",
  "Accounting",
];

export function HomeSearchPanel() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [mode, setMode] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const query = new URLSearchParams();
    if (search.trim()) query.set("search", search.trim());
    if (subject) query.set("subject", subject);
    if (mode) query.set("mode", mode);
    const queryString = query.toString();
    router.push(queryString ? `/tuitions?${queryString}` : "/tuitions");
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-4 shadow-card sm:p-5">
      <p className="mb-4 text-sm font-bold text-[var(--charcoal)]">
        Search approved tuition listings
      </p>
      <form onSubmit={handleSubmit} role="search" className="grid gap-3">
        <label className="min-w-0">
          <span className="sr-only">Keyword or subject</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            maxLength={100}
            placeholder="What would you like to learn?"
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <label>
            <span className="sr-only">Subject</span>
            <select
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--charcoal)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15"
            >
              <option value="">All subjects</option>
              {subjects.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Learning mode</span>
            <select
              value={mode}
              onChange={(event) => setMode(event.target.value)}
              className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--charcoal)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15"
            >
              <option value="">Any mode</option>
              <option value="Online">Online</option>
              <option value="Offline">In person</option>
            </select>
          </label>
          <Button type="submit" className="h-12 px-5">
            Find tutors
          </Button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold text-[var(--muted)]">
          Popular:
        </span>
        {subjects.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => router.push(`/tuitions?subject=${encodeURIComponent(item)}`)}
            className="rounded-full border border-[var(--border)] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition hover:border-[var(--brand-lilac)] hover:bg-[var(--lavender)] hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
