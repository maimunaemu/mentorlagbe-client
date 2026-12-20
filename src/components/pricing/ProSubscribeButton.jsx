"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import {
  DashboardAuthenticationError,
  getVerifiedDashboardSession,
} from "@/lib/dashboard-api";
import { createProCheckoutSession } from "@/lib/payment-api";

export function ProSubscribeButton({
  className = "mt-8 w-full",
  label = "Subscribe with Stripe",
  variant = "primary",
  size = "md",
}) {
  const router = useRouter();
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    getVerifiedDashboardSession()
      .then((result) => {
        if (active) setSession(result);
      })
      .catch(() => {
        if (active) setSession(null);
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const user = session?.user;
  const isGuest = !checking && !user;
  const isAdmin = user?.role === "admin";
  const isPro = typeof user?.plan === "string" && user.plan.toLowerCase() === "pro";

  if (isGuest) {
    return (
      <Button href="/sign-in" variant={variant} size={size} className={className}>
        {label}
      </Button>
    );
  }

  if (isAdmin) {
    return (
      <Button type="button" disabled variant={variant} size={size} className={className} title="Pro plans are not available for admin accounts">
        Not available for Admin
      </Button>
    );
  }

  if (isPro) {
    return (
      <Button type="button" disabled variant={variant} size={size} className={className} title="You already have the Pro plan">
        Current plan: Pro
      </Button>
    );
  }

  async function handleSubscribe() {
    if (!session?.accessToken) {
      router.push("/sign-in");
      return;
    }
    setLoading(true);
    try {
      const payload = await createProCheckoutSession(session.accessToken);
      window.location.href = payload.url;
    } catch (error) {
      setLoading(false);
      if (error instanceof DashboardAuthenticationError) {
        router.push("/sign-in");
        return;
      }
      toast.error(error instanceof Error ? error.message : "Could not start checkout. Please try again.");
    }
  }

  return (
    <Button
      type="button"
      onClick={handleSubscribe}
      loading={loading || checking}
      disabled={checking}
      variant={variant}
      size={size}
      className={className}
      title={checking ? "Checking your account…" : undefined}
    >
      {checking ? "Checking account…" : label}
    </Button>
  );
}
