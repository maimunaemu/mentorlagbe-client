"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  DashboardApiError,
  DashboardAuthenticationError,
  getVerifiedDashboardSession,
  submitTuitionApplication,
  TuitionApplicationError,
} from "@/lib/dashboard-api";
import { Button } from "@/components/ui/Button";

export function TuitionApplicationForm({ tuitionId }) {
  const router = useRouter();
  const submissionLock = useRef(false);
  const [session, setSession] = useState(null);
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    getVerifiedDashboardSession()
      .then((verifiedSession) => {
        if (!active) return;
        setSession(verifiedSession);
        setStatus("ready");
      })
      .catch((error) => {
        if (!active) return;
        setStatus(
          error instanceof DashboardAuthenticationError ? "signed-out" : "error",
        );
      });

    return () => {
      active = false;
    };
  }, [retryCount]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submissionLock.current || !session || session.user.role !== "student") {
      return;
    }

    submissionLock.current = true;
    setSubmitting(true);
    try {
      await submitTuitionApplication(
        session.accessToken,
        tuitionId,
        message.trim(),
      );
      setSubmitted(true);
      toast.success("Your application was submitted.");
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      const notice =
        error instanceof TuitionApplicationError ||
        error instanceof DashboardApiError
          ? error.message
          : "Your application could not be submitted. Please try again.";
      toast.error(notice);
    } finally {
      submissionLock.current = false;
      setSubmitting(false);
    }
  }

  return (
    <section
      aria-labelledby="apply-heading"
      className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <h2
        id="apply-heading"
        className="text-lg font-bold text-[var(--charcoal)]"
      >
        Interested in this tuition?
      </h2>

      {status === "loading" ? (
        <p role="status" className="mt-3 text-sm text-[var(--muted)]">
          Checking your account…
        </p>
      ) : status === "error" ? (
        <div className="mt-3">
          <p role="alert" className="text-sm leading-6 text-[var(--muted)]">
            We could not verify your account right now. Try again before
            applying.
          </p>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setRetryCount((count) => count + 1)}
            className="mt-4"
          >
            Retry
          </Button>
        </div>
      ) : status === "signed-out" ? (
        <div className="mt-3">
          <p className="text-sm leading-6 text-[var(--muted)]">
            Sign in with a student account to apply for this tuition.
          </p>
          <Button href="/sign-in" className="mt-4">
            Sign in to apply
          </Button>
        </div>
      ) : session.user.role !== "student" ? (
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
          Applications are available to student accounts. You are signed in as
          a {session.user.role}.
        </p>
      ) : submitted ? (
        <p role="status" className="mt-3 text-sm leading-6 text-emerald-800">
          Your application was submitted. You can review its status in your
          <Link
            href="/dashboard/student/my-applications"
            className="ml-1 font-semibold text-[var(--brand-primary)] underline underline-offset-2"
          >
            student dashboard
          </Link>
          .
        </p>
      ) : (
        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-semibold text-[var(--charcoal)]">
              Note to the tutor
            </span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={1000}
              rows={4}
              placeholder="Share a little about your learning goals and availability."
              className="mt-1.5 block w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--surface-card)] px-3.5 py-3 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15"
            />
            <span className="mt-1 block text-right text-xs text-[var(--muted)]">
              {message.length}/1000
            </span>
          </label>
          <Button
            type="submit"
            disabled={!message.trim() || submitting}
            loading={submitting}
          >
            {submitting ? "Submitting…" : "Apply for this tuition"}
          </Button>
        </form>
      )}
    </section>
  );
}
