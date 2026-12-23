"use client";

import { Badge } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { ProSubscribeButton } from "@/components/pricing/ProSubscribeButton";
import { useAppSession } from "@/components/providers/SessionProvider";

export function PlanCard({ role, plan }) {
  const { status, user } = useAppSession();
  const isAudience = user?.role === role;
  const isPro = isAudience && user?.plan?.toLowerCase() === "pro";
  const isLoading = status === "loading";
  const isAdmin = user?.role === "admin";

  return (
    <article className={`flex flex-col rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-6 shadow-sm sm:p-8 ${user && !isAudience && !isAdmin ? "opacity-55" : ""}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-xl font-bold text-[var(--charcoal)]">{plan.label}</h2>
        <Badge variant={isPro ? "warning" : undefined}>{isPro ? "Pro" : "Available"}</Badge>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)]">$0 <span className="ml-1 text-sm font-medium text-[var(--muted)]">free</span></p>
      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Essential {plan.label.toLowerCase()} tools.</p>
      <ul className="mt-6 flex-1 space-y-3">{plan.features.map((feature) => <li key={feature} className="text-sm text-[var(--charcoal)]">✓ {feature}</li>)}</ul>
      {isLoading ? <Button type="button" disabled className="mt-8 w-full">Loading…</Button> : isAdmin ? <Button type="button" disabled className="mt-8 w-full">Admins cannot subscribe</Button> : !user ? <Button href={`/sign-up?role=${role}`} variant="secondary" className="mt-8 w-full">Join as a {plan.label}</Button> : !isAudience ? <Button type="button" disabled className="mt-8 w-full">For {plan.label.toLowerCase()}s only</Button> : <Button type="button" disabled className="mt-8 w-full">{isPro ? "Current plan: Pro" : "Current plan: Free"}</Button>}
      <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <p className="text-2xl font-bold text-[var(--charcoal)]">{plan.proPrice}</p>
        <p className="mt-1 text-sm text-[var(--muted)]">{plan.proName}</p>
        <ProSubscribeButton role={role} className="mt-4 w-full" label={isPro ? "Current plan: Pro" : "Upgrade to Pro"} />
      </div>
    </article>
  );
}
