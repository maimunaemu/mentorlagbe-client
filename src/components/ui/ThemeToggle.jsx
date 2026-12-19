"use client";

import { useTheme } from "@/components/ui/ThemeProvider";
import { toast } from "sonner";

export function ThemeToggle({ className = "" }) {
  const { toggleTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      title="Switch between light and dark themes"
      onClick={() => {
        try {
          toggleTheme();
        } catch (error) {
          toast.error(
            error instanceof Error ? error.message : "Theme preference could not be saved.",
          );
        }
      }}
      className={`grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface-card)] text-[var(--charcoal)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="hidden size-5 dark:block"
      >
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="block size-5 dark:hidden"
      >
        <path d="M20.2 15.4A8.4 8.4 0 0 1 8.6 3.8 8.8 8.8 0 1 0 20.2 15.4Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
