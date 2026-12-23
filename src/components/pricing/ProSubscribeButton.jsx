"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { DashboardAuthenticationError } from "@/lib/dashboard-api";
import { useAppSession } from "@/components/providers/SessionProvider";
import { createProCheckoutSession } from "@/lib/payment-api";

export function ProSubscribeButton({
  className = "mt-8 w-full",
  label = "Subscribe with Stripe",
  variant = "primary",
  size = "md",
  role,
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { status, user, accessToken } = useAppSession();
  const checking = status === "loading";
  const session = accessToken ? { accessToken } : null;

  const isGuest = !checking && !user;
  const isAdmin = user?.role === "admin";
  const isWrongRole = role && user && user.role !== role;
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
        Admins cannot subscribe
      </Button>
    );
  }

  if (isWrongRole) return <Button type="button" disabled variant={variant} size={size} className={className}>For {role}s only</Button>;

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
