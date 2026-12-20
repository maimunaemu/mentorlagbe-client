"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useDashboardSession } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/Button";
import { Card, SectionHeading, SkeletonCard } from "@/components/ui/Primitives";
import { TuitionForm, emptyTuitionValues } from "@/components/dashboard/TuitionForm";
import {
  DashboardAuthenticationError,
  getDashboardStatistics,
} from "@/lib/dashboard-api";
import { uploadProfileImage } from "@/lib/profile-api";
import { ProSubscribeButton } from "@/components/pricing/ProSubscribeButton";
import {
  TutorTuitionError,
  createTutorTuition,
  getMyTuitions,
} from "@/lib/tutor-tuitions-api";

const FREE_LIMIT = 2;

export function TutorPostTuition() {
  const router = useRouter();
  const { accessToken } = useDashboardSession();
  const [status, setStatus] = useState("loading");
  const [limitReached, setLimitReached] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([
      getDashboardStatistics("tutor", accessToken),
      getMyTuitions(accessToken, { page: 1, limit: 1 }),
    ])
      .then(([stats, mine]) => {
        if (!active) return;
        setLimitReached(stats.currentPlan !== "Pro" && mine.pagination.totalItems >= FREE_LIMIT);
        setStatus("ready");
      })
      .catch((error) => {
        if (!active) return;
        if (error instanceof DashboardAuthenticationError) {
          router.replace("/sign-in");
          return;
        }
        setStatus("error");
      });
    return () => {
      active = false;
    };
  }, [accessToken, retryCount, router]);

  async function handleSubmit(values, bannerFile) {
    try {
      const bannerImage = bannerFile
        ? await uploadProfileImage(accessToken, bannerFile)
        : values.bannerImage;
      await createTutorTuition(accessToken, { ...values, bannerImage });
      toast.success("Tuition submitted for approval.");
      router.push("/dashboard/tutor/my-tuitions");
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      if (error instanceof TutorTuitionError && error.code === "FREE_TUITION_LIMIT_REACHED") {
        setLimitReached(true);
      }
      toast.error(
        error instanceof Error ? error.message : "Your tuition could not be posted. Please try again.",
      );
      throw error;
    }
  }

  if (status === "loading") {
    return (
      <section className="space-y-5">
        <SkeletonCard />
      </section>
    );
  }

  if (status === "error") {
    return (
      <section role="alert" className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-6">
        <h1 className="text-lg font-semibold text-[var(--charcoal)]">Could not load posting details</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Please try again.</p>
        <Button type="button" variant="secondary" className="mt-4"
          onClick={() => { setStatus("loading"); setRetryCount((c) => c + 1); }}>
          Try again
        </Button>
      </section>
    );
  }

  return (
    <section className="min-w-0 space-y-5">
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm sm:p-7">
        <SectionHeading
          eyebrow="Tutor dashboard"
          title="Post a Tuition"
          subtitle="New posts are saved as pending and appear publicly after admin approval."
        />
      </header>

      {limitReached ? (
        <Card className="p-5 text-center sm:p-8" as="section">
          <h2 className="text-lg font-semibold text-[var(--charcoal)]">Free plan limit reached</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">
            Free tutors can have at most {FREE_LIMIT} tuition posts. Upgrade to Pro to post unlimited
            tuitions, or delete an existing post from My Tuitions.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <ProSubscribeButton label="Upgrade to Pro" className="" />
            <Button href="/dashboard/tutor/my-tuitions" variant="secondary">View my tuitions</Button>
          </div>
        </Card>
      ) : (
        <Card className="p-5 sm:p-7">
          <TuitionForm initialValues={emptyTuitionValues} submitLabel="Submit for approval" onSubmit={handleSubmit} />
        </Card>
      )}

      <p className="text-xs text-[var(--muted)]">
        Need more posts?{" "}
        <Link href="/pricing" className="font-semibold text-[var(--brand-primary)] underline underline-offset-4">
          Compare Free and Pro plans
        </Link>
      </p>
    </section>
  );
}
