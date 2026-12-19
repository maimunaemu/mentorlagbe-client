"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

const subjects = [
  ["Mathematics", "Math"],
  ["Physics", "Physics"],
  ["Programming", "Programming"],
  ["IELTS", "IELTS"],
  ["Chemistry", "Chemistry"],
  ["Accounting", "Accounting"],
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
    <div className="rounded-2xl border border-white/20 bg-[var(--surface-card)]/95 p-4 shadow-[0_24px_70px_rgba(12,9,38,0.3)] backdrop-blur-xl sm:p-5">
      <p className="mb-4 text-sm font-bold text-[var(--charcoal)]">
        Find a learning opportunity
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
            className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
          <label>
            <span className="sr-only">Subject</span>
            <select
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              className="h-12 w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--charcoal)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20"
            >
              <option value="">All subjects</option>
              {subjects.map(([label, value]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Learning mode</span>
            <select
              value={mode}
              onChange={(event) => setMode(event.target.value)}
              className="h-12 w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--charcoal)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20"
            >
              <option value="">Any mode</option>
              <option value="Online">Online</option>
              <option value="Offline">In person</option>
            </select>
          </label>
          <Button
            type="submit"
            className="home-shine h-12 whitespace-nowrap px-4 dark:bg-violet-700 dark:hover:bg-violet-600"
          >
            Find Tutors
          </Button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold text-[var(--muted)]">
          Popular:
        </span>
        {subjects.map(([label, value]) => (
          <button
            key={value}
            type="button"
            onClick={() => router.push(`/tuitions?subject=${encodeURIComponent(value)}`)}
            className="rounded-full border border-[var(--border)] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition hover:border-[var(--brand-lilac)] hover:bg-[var(--lavender)] hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
