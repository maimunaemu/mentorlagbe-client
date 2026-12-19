"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  DashboardApiError,
  DashboardAuthenticationError,
  TuitionApplicationError,
  getVerifiedDashboardSession,
} from "@/lib/dashboard-api";
import {
  checkStudentApplication,
  submitStudentApplication,
} from "@/lib/applications-api";
import { getPhoneError } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

const fieldClassName =
  "mt-1.5 block w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] px-3.5 py-3 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15";

export function TuitionApplicationForm({ tuitionId }) {
  const router = useRouter();
  const submissionLock = useRef(false);
  const [session, setSession] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);
  const [application, setApplication] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [studentPhone, setStudentPhone] = useState("");
  const [preferredSchedule, setPreferredSchedule] = useState("");
  const [studentNote, setStudentNote] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    getVerifiedDashboardSession()
      .then(async (verifiedSession) => {
        let currentApplication = null;
        if (verifiedSession.user.role === "student") {
          currentApplication = await checkStudentApplication(
            verifiedSession.accessToken,
            tuitionId,
          );
        }
        if (!active) return;
        setSession(verifiedSession);
        setApplication(currentApplication);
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
  }, [retryCount, tuitionId]);

  function closeModal() {
    if (submitting) return;
    setModalOpen(false);
    setFormError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (
      submissionLock.current ||
      !session ||
      session.user.role !== "student" ||
      application?.applied
    ) {
      return;
    }

    const invalidPhone = getPhoneError(studentPhone, { required: true });
    setPhoneError(invalidPhone);
    if (invalidPhone) return;
    if (!preferredSchedule.trim()) {
      setFormError("Add your preferred schedule before applying.");
      return;
    }

    submissionLock.current = true;
    setSubmitting(true);
    setFormError("");
    try {
      await submitStudentApplication(session.accessToken, {
        tuitionId,
        studentPhone: studentPhone.trim(),
        preferredSchedule: preferredSchedule.trim(),
        studentNote: studentNote.trim(),
      });
      setApplication({ applied: true, status: "pending" });
      setModalOpen(false);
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
      setFormError(notice);
      toast.error(notice);
      if (error?.status === 409) {
        try {
          const currentApplication = await checkStudentApplication(
            session.accessToken,
            tuitionId,
          );
          setApplication(currentApplication);
        } catch {
          setStatus("loading");
          setRetryCount((count) => count + 1);
        }
      }
    } finally {
      submissionLock.current = false;
      setSubmitting(false);
    }
  }

  return (
    <section
      aria-labelledby="apply-heading"
      className="mt-8 min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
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
            We could not check your application status right now. Try again.
          </p>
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
      ) : session?.user.role !== "student" ? (
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
          Applications are available to student accounts. You are signed in as
          a {session?.user.role}.
        </p>
      ) : application?.applied ? (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <p className="text-sm text-[var(--muted)]">
            Application status:{" "}
            <span className="font-semibold capitalize text-[var(--charcoal)]">
              {application.status || "submitted"}
            </span>
          </p>
          <Button href="/dashboard/student/my-applications" variant="secondary">
            Applied - view status
          </Button>
        </div>
      ) : (
        <div className="mt-3">
          <p className="text-sm leading-6 text-[var(--muted)]">
            Send your preferred schedule and contact details to the tutor.
          </p>
          <Button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-4"
          >
            Apply for this tuition
          </Button>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title="Apply for this tuition"
        className="max-w-xl"
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-semibold text-[var(--charcoal)]">
              Phone number <span aria-hidden="true">*</span>
            </span>
            <input
              type="tel"
              autoComplete="tel"
              required
              maxLength={20}
              value={studentPhone}
              onChange={(event) => {
                setStudentPhone(event.target.value);
                setPhoneError("");
              }}
              onBlur={() =>
                setPhoneError(getPhoneError(studentPhone, { required: true }))
              }
              aria-invalid={Boolean(phoneError)}
              aria-describedby={phoneError ? "application-phone-error" : undefined}
              placeholder="+880 1XXX-XXXXXX"
              className={fieldClassName}
            />
            {phoneError && (
              <span
                id="application-phone-error"
                role="alert"
                className="mt-1 block text-xs text-red-700 dark:text-red-300"
              >
                {phoneError}
              </span>
            )}
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[var(--charcoal)]">
              Preferred schedule <span aria-hidden="true">*</span>
            </span>
            <input
              type="text"
              required
              maxLength={200}
              value={preferredSchedule}
              onChange={(event) => setPreferredSchedule(event.target.value)}
              placeholder="For example, weekday evenings"
              className={fieldClassName}
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[var(--charcoal)]">
              Note to the tutor <span className="font-normal text-[var(--muted)]">(optional)</span>
            </span>
            <textarea
              value={studentNote}
              onChange={(event) => setStudentNote(event.target.value)}
              maxLength={1000}
              rows={4}
              placeholder="Share a little about your learning goals."
              className={`${fieldClassName} resize-y`}
            />
            <span className="mt-1 block text-right text-xs text-[var(--muted)]">
              {studentNote.length}/1000
            </span>
          </label>

          {formError && (
            <p role="alert" className="text-sm text-red-700 dark:text-red-300">
              {formError}
            </p>
          )}

          <div className="flex flex-wrap justify-end gap-3 pt-1">
            <Button
              type="button"
              variant="secondary"
              disabled={submitting}
              onClick={closeModal}
            >
              Not now
            </Button>
            <Button
              type="submit"
              loading={submitting}
              disabled={submitting}
            >
              {submitting ? "Submitting…" : "Submit application"}
            </Button>
          </div>
        </form>
      </Modal>
    </section>
  );
}
