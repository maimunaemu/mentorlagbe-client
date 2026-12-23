"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppSession } from "@/components/providers/SessionProvider";
import { Button } from "@/components/ui/Button";

export function RoleAwareCTA({ label, audience, variant = "primary", className = "", size = "md" }) {
  const router = useRouter();
  const { status, user } = useAppSession();
  const wrongAudience = user && audience === "tutor" && user.role === "student";
  const href = status === "unauthenticated"
    ? `/sign-up?role=${audience}`
    : user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === audience
        ? audience === "tutor" ? "/dashboard/tutor/post-tuition" : "/dashboard/student"
        : undefined;

  function handleClick() {
    if (wrongAudience) {
      toast.info("You are signed in as a student. Tutor accounts are separate.");
      return;
    }
    if (href) router.push(href);
  }

  if (status === "loading") {
    return <Button type="button" disabled variant={variant} size={size} className={className}>Loading…</Button>;
  }

  return (
    <Button type="button" onClick={handleClick} disabled={wrongAudience} variant={variant} size={size} className={className} title={wrongAudience ? "Tutor accounts are separate" : undefined}>
      {label}
    </Button>
  );
}
