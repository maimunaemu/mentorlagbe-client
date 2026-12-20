"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DashboardAuthenticationError,
  getDashboardStatistics,
} from "@/lib/dashboard-api";
import { getStudentApplications, getTutorApplications } from "@/lib/applications-api";
import { useDashboardSession } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/Button";

const statisticAccents = [
  "bg-[var(--brand-primary)]",
  "bg-[var(--brand-lilac)]",
  "bg-[var(--brand-plum)]",
  "bg-[var(--brand-primary-dark)]",
];

const overviewContent = {
  student: {
    title: "Student Overview",
    description: "Track your tuition applications and subscription plan.",
    cards: [
      {
        label: "Total Applied",
        key: "totalAppliedTuitions",
        description: "Applications you have submitted",
      },
      {
        label: "Accepted Applications",
        key: "acceptedApplications",
        description: "Applications accepted by tutors",
      },
      {
        label: "Pending Applications",
        key: "pendingApplications",
        description: "Applications awaiting a decision",
      },
      {
        label: "Current Plan",
        key: "currentPlan",
        description: "Your current subscription",
      },
    ],
  },
  tutor: {
    title: "Tutor Overview",
    description: "Review your tuition posts, applicants, and current plan.",
    cards: [
      {
        label: "Total Tuitions Posted",
        key: "totalTuitionsPosted",
        description: "Tuition posts under your account",
      },
      {
        label: "Active / Approved Tuitions",
        key: "activeApprovedTuitions",
        description: "Approved posts currently active",
      },
      {
        label: "Total Applicants Received",
        key: "totalApplicantsReceived",
        description: "Applications received on your posts",
      },
      {
        label: "Current Plan",
        key: "currentPlan",
        description: "Your current subscription",
      },
    ],
  },
  admin: {
    title: "Admin Overview",
    description: "Monitor platform accounts, tuition approvals, and paid revenue.",
    cards: [
      {
        label: "Total Users",
        key: "totalUsers",
        description: "Registered application profiles",
      },
      {
        label: "Total Tutors",
        key: "totalTutors",
        description: "Profiles with the tutor role",
      },
      {
        label: "Pending Tuitions",
        key: "pendingTuitions",
        description: "Posts awaiting admin review",
      },
      {
        label: "Approved Tuitions",
        key: "approvedTuitions",
        description: "Posts approved by an admin",
      },
      {
        label: "Total Stripe Revenue",
        key: "totalStripeRevenue",
        description: "Successfully paid Stripe records",
      },
    ],
  },
};

const overviewActions = {
  student: [
    { label: "Browse tuitions", href: "/tuitions", variant: "primary" },
    {
      label: "My applications",
      href: "/dashboard/student/my-applications",
      variant: "secondary",
    },
  ],
  tutor: [
    {
      label: "My tuitions",
      href: "/dashboard/tutor/my-tuitions",
      variant: "primary",
    },
    {
      label: "View applicants",
      href: "/dashboard/tutor/applicants",
      variant: "secondary",
    },
  ],
  admin: [
    {
      label: "Review tuitions",
      href: "/dashboard/admin/tuitions",
      variant: "primary",
    },
    {
      label: "User management",
      href: "/dashboard/admin/users",
      variant: "secondary",
    },
  ],
};

function formatCount(value) {
  return Number.isSafeInteger(value) && value >= 0
    ? value.toLocaleString()
    : "Not available";
}

function formatRevenue(revenue) {
  if (!Array.isArray(revenue)) return "Not available";
  if (revenue.length === 0) return "0";

  return revenue
    .map(({ currency, amountMinor }) => {
      if (
        typeof currency !== "string" ||
        !/^[a-z]{3}$/i.test(currency) ||
        typeof amountMinor !== "number" ||
        !Number.isFinite(amountMinor)
      ) {
        return "Not available";
      }

      const currencyCode = currency.toUpperCase();
      try {
        const formatter = new Intl.NumberFormat(undefined, {
          style: "currency",
          currency: currencyCode,
        });
        const fractionDigits = formatter.resolvedOptions().maximumFractionDigits;
        return formatter.format(amountMinor / 10 ** fractionDigits);
      } catch {
        return `${currencyCode} ${amountMinor}`;
      }
    })
    .join(" / ");
}

function getCardValue(key, data) {
  if (key === "currentPlan") {
    return data.currentPlan === "Pro" || data.currentPlan === "Free"
      ? data.currentPlan
      : "Not available";
  }
  if (key === "totalStripeRevenue") {
    return formatRevenue(data.totalStripeRevenue);
  }
  return formatCount(data[key]);
}

function getEmptyState(role, data) {
  if (role === "student" && data.totalAppliedTuitions === 0) {
    return "You have not applied to any tuition opportunities yet. Your application activity will appear here.";
  }
  if (role === "tutor" && data.totalTuitionsPosted === 0) {
    return "You have not posted any tuitions yet. Your tuition and applicant activity will appear here.";
  }
  if (
    role === "admin" &&
    data.pendingTuitions === 0 &&
    data.approvedTuitions === 0
  ) {
    return "There are no pending or approved tuition posts to review yet.";
  }
  return null;
}

function StatisticCard({ label, value, description, accent }) {
  return (
    <article className="flex min-h-36 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold leading-5 text-[var(--muted)]">
          {label}
        </h3>
        <span
          aria-hidden="true"
          className={`mt-0.5 size-2.5 shrink-0 rounded-full ${accent}`}
        />
      </div>
      <p className="mt-4 break-words text-2xl font-bold tracking-[-0.03em] text-[var(--charcoal)]">
        {value}
      </p>
      <p className="mt-auto pt-2 text-xs leading-5 text-[var(--muted)]">
        {description}
      </p>
    </article>
  );
}

function StatisticsSkeleton({ count }) {
  return (
    <div
      aria-label="Loading dashboard statistics"
      role="status"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="min-h-36 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5"
        >
          <div className="h-4 w-3/4 rounded bg-[var(--lavender)]" />
          <div className="mt-5 h-8 w-1/2 rounded bg-[var(--lavender)]" />
          <div className="mt-4 h-3 w-full rounded bg-[var(--lavender)]" />
        </div>
      ))}
    </div>
  );
}

export function DashboardOverview({ role }) {
  const router = useRouter();
  const { accessToken } = useDashboardSession();
  const [statistics, setStatistics] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);
  const content = overviewContent[role];

  useEffect(() => {
    let active = true;
    const request =
      role === "student"
        ? Promise.all([
            getDashboardStatistics(role, accessToken),
            getStudentApplications(accessToken, { page: 1, limit: 1 }),
          ]).then(([data, applications]) => ({
            ...data,
            totalAppliedTuitions: applications.counts.all,
            acceptedApplications: applications.counts.accepted,
            pendingApplications: applications.counts.pending,
          }))
        : role === "tutor"
          ? Promise.allSettled([
              getDashboardStatistics(role, accessToken),
              getTutorApplications(accessToken, { page: 1, limit: 1 }),
            ]).then(([statsResult, applicantsResult]) => {
              if (statsResult.status === "rejected") throw statsResult.reason;
              if (applicantsResult.status === "fulfilled") {
                return {
                  ...statsResult.value,
                  totalApplicantsReceived: applicantsResult.value.counts.all,
                };
              }
              return statsResult.value;
            })
          : getDashboardStatistics(role, accessToken);

    request
      .then((data) => {
        if (!active) return;
        setStatistics(data);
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
  }, [accessToken, retryCount, role, router]);

  if (status === "loading") {
    return <StatisticsSkeleton count={content.cards.length} />;
  }

  if (status === "error" || !statistics) {
    return (
      <section className="rounded-panel border border-[var(--border)] bg-[var(--surface-card)] px-5 py-10 text-center sm:px-8">
        <h1 className="text-lg font-semibold text-[var(--charcoal)]">
          Overview statistics are unavailable
        </h1>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          We could not load your latest dashboard information. Please try again.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("loading");
            setRetryCount((count) => count + 1);
          }}
          className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
        >
          Retry
        </button>
      </section>
    );
  }

  const emptyState = getEmptyState(role, statistics);

  return (
    <section aria-labelledby="dashboard-overview-heading">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
          Overview
        </p>
        <h1
          id="dashboard-overview-heading"
          className="mt-2 text-section-title text-[var(--charcoal)]"
        >
          {content.title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          {content.description}
        </p>
      </header>

      <div
        className={`grid gap-4 sm:grid-cols-2 ${
          role === "admin" ? "xl:grid-cols-3" : "xl:grid-cols-4"
        }`}
      >
        {content.cards.map((card, index) => (
          <StatisticCard
            key={card.key}
            label={card.label}
            value={getCardValue(card.key, statistics)}
            description={card.description}
            accent={statisticAccents[index % statisticAccents.length]}
          />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {overviewActions[role].map((action) => (
          <Button
            key={action.href}
            href={action.href}
            variant={action.variant}
          >
            {action.label}
          </Button>
        ))}
      </div>

      {emptyState && (
        <div className="mt-6 rounded-2xl border border-dashed border-[var(--brand-lilac)] bg-[var(--surface-card)] px-5 py-6 sm:px-6">
          <h2 className="text-sm font-semibold text-[var(--charcoal)]">
            No activity yet
          </h2>
          <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
            {emptyState}
          </p>
        </div>
      )}
    </section>
  );
}
