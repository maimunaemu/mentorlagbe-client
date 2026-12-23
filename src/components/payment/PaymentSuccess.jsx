"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Primitives";
import { useAppSession } from "@/components/providers/SessionProvider";
import { verifyProPayment } from "@/lib/payment-api";

const dashboardPaths = {
  student: "/dashboard/student",
  tutor: "/dashboard/tutor",
  admin: "/dashboard/admin",
};

export function PaymentSuccess() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { status, accessToken, refresh } = useAppSession();
  const sessionId = searchParams.get("session_id");
  const [state, setState] = useState(sessionId ? "loading" : "error");
  const [message, setMessage] = useState(
    sessionId ? "" : "No checkout session was provided. If you completed payment, please check your dashboard or contact support.",
  );
  const [verifiedUser, setVerifiedUser] = useState(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      toast.error("Please sign in to continue");
      router.replace("/sign-in");
    }
  }, [router, status]);

  useEffect(() => {
    let active = true;
    if (!sessionId || status !== "authenticated" || !accessToken) {
      return undefined;
    }

    async function verify() {
      try {
        await verifyProPayment(accessToken, sessionId);
        const refreshed = await refresh();
        if (!active) return;
        setVerifiedUser(refreshed.user);
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("mentorlagbe:profile-updated", { detail: { user: refreshed.user } }),
          );
        }
        setState("success");
      } catch (error) {
        if (!active) return;
        setState("error");
        setMessage(
          error instanceof Error
            ? error.message
            : "Your payment could not be verified. Please try again from your dashboard.",
        );
      }
    }

    void verify();
    return () => {
      active = false;
    };
  }, [accessToken, refresh, sessionId, status]);

  const dashboardHref = verifiedUser ? dashboardPaths[verifiedUser.role] || "/dashboard" : "/dashboard";

  if (status !== "authenticated") {
    return (
      <main className="bg-[var(--surface)] py-page sm:py-page-lg">
        <div className="container-shell max-w-xl">
          <p role="status" className="text-center text-sm text-[var(--muted)]">Verifying your sessionâ€¦</p>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[var(--surface)] py-page sm:py-page-lg">
      <div className="container-shell max-w-xl">
        <section className="rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-6 text-center shadow-sm sm:p-10">
          {state === "loading" && (
            <>
              <h1 className="font-heading text-2xl font-bold text-[var(--charcoal)]">Verifying your payment…</h1>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Please wait while we confirm your Pro plan.</p>
            </>
          )}
          {state === "success" && (
            <>
              <Badge variant="warning">Pro</Badge>
              <h1 className="mt-4 font-heading text-2xl font-bold text-[var(--charcoal)]">You&apos;re now on the Pro plan</h1>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                Payment verified successfully. Your {verifiedUser?.role === "tutor" ? "Pro Tutor" : verifiedUser?.role === "student" ? "Pro Student" : "Pro"} plan is now active.
              </p>
              <Button href={dashboardHref} className="mt-6 w-full">Go to Dashboard</Button>
            </>
          )}
          {state === "error" && (
            <>
              <h1 className="font-heading text-2xl font-bold text-[var(--charcoal)]">We couldn&apos;t verify your payment</h1>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{message}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Button href="/dashboard">Go to Dashboard</Button>
                <Button href="/pricing" variant="secondary">Back to Pricing</Button>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
