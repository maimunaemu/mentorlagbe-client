"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSession } from "@/components/providers/SessionProvider";

const dashboardPaths = {
  student: "/dashboard/student",
  tutor: "/dashboard/tutor",
  admin: "/dashboard/admin",
};

function AuthPageSkeleton() {
  return (
    <main className="bg-[var(--surface)] px-4 py-8 sm:px-6 sm:py-12">
      <div className="container-shell flex min-h-[68vh] items-center justify-center">
        <div role="status" className="h-12 w-48 animate-pulse rounded-xl bg-[var(--border)]" />
      </div>
    </main>
  );
}

export function AuthPageGuard({ children }) {
  const router = useRouter();
  const { status, user } = useAppSession();
  const destination = user?.role ? dashboardPaths[user.role] : null;

  useEffect(() => {
    if (status === "authenticated" && destination) router.replace(destination);
  }, [destination, router, status]);

  if (status === "loading" || status === "authenticated") {
    return <AuthPageSkeleton />;
  }

  return children;
}
