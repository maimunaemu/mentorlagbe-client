"use client";

import Image from "next/image";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppSession } from "@/components/providers/SessionProvider";
import { Logo } from "@/components/brand/Logo";
import { Badge } from "@/components/ui/Primitives";
import { authClient, clearStoredAuthToken } from "@/lib/auth-client";

const DashboardSessionContext = createContext(null);

const roleTitles = {
  student: "Student",
  tutor: "Tutor",
  admin: "Admin",
};

const dashboardPaths = {
  student: "/dashboard/student",
  tutor: "/dashboard/tutor",
  admin: "/dashboard/admin",
};

const navigationByRole = {
  student: [
    { label: "Overview", href: "/dashboard/student", icon: "overview" },
    {
      label: "My Applications",
      href: "/dashboard/student/my-applications",
      icon: "applications",
    },
    { label: "Saved", href: "/dashboard/student/saved", icon: "saved" },
    { label: "Update Profile", href: "/dashboard/profile", icon: "profile" },
  ],
  tutor: [
    { label: "Overview", href: "/dashboard/tutor", icon: "overview" },
    {
      label: "Post a Tuition",
      href: "/dashboard/tutor/post-tuition",
      icon: "post",
    },
    {
      label: "My Tuitions",
      href: "/dashboard/tutor/my-tuitions",
      icon: "tuitions",
    },
    {
      label: "Applicants",
      href: "/dashboard/tutor/applicants",
      icon: "applicants",
    },
    { label: "Update Profile", href: "/dashboard/profile", icon: "profile" },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: "overview" },
    {
      label: "User Management",
      href: "/dashboard/admin/users",
      icon: "users",
    },
    {
      label: "Manage Tuitions",
      href: "/dashboard/admin/tuitions",
      icon: "tuitions",
    },
    {
      label: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: "transactions",
    },
    { label: "Update Profile", href: "/dashboard/profile", icon: "profile" },
  ],
};

function getRoleRedirect(pathname, role) {
  const dashboardPath = dashboardPaths[role];
  if (pathname === "/dashboard") return dashboardPath;

  const requestedRole = pathname.split("/")[2];
  if (
    ["student", "tutor", "admin"].includes(requestedRole) &&
    requestedRole !== role
  ) {
    return dashboardPath;
  }

  return null;
}

function DashboardIcon({ name }) {
  const iconContent = {
    overview: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="4" rx="1.5" />
        <rect x="13.5" y="10.5" width="7" height="10" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      </>
    ),
    applications: (
      <>
        <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" />
        <path d="M14 4v4h4M9 12h6M9 15.5h6" />
      </>
    ),
    post: (
      <>
        <path d="M12 5v14M5 12h14" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
    tuitions: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z" />
        <path d="M4 16.5A2.5 2.5 0 0 1 6.5 14H20M8 7h7M8 10h7" />
      </>
    ),
    applicants: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.75 20a6.25 6.25 0 0 1 12.5 0M16 5.25a3.5 3.5 0 0 1 0 6.75m1.25 2.25A5.25 5.25 0 0 1 21.25 20" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.75 20a6.25 6.25 0 0 1 12.5 0M16 5.25a3.5 3.5 0 0 1 0 6.75m1.25 2.25A5.25 5.25 0 0 1 21.25 20" />
      </>
    ),
    transactions: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M3 9h18M7 14h4" />
      </>
    ),
    profile: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </>
    ),
    saved: (
      <>
        <path d="M6 4.5A2.5 2.5 0 0 1 8.5 2h7A2.5 2.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5Z" />
        <path d="m9.5 8 2.5 2.5L14.5 8" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 shrink-0"
    >
      {iconContent[name]}
    </svg>
  );
}

function getSafeImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const imageUrl = value.trim();
  if (imageUrl.startsWith("/") && !imageUrl.startsWith("//")) return imageUrl;

  try {
    const parsedUrl = new URL(imageUrl);
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:"
      ? imageUrl
      : null;
  } catch {
    return null;
  }
}

function ProfileAvatar({ user }) {
  const [failedImageUrl, setFailedImageUrl] = useState("");
  const imageUrl = getSafeImageUrl(user.image);
  const initials = (user.name || "Account")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();

  return (
    <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--lavender)] text-sm font-bold text-[var(--brand-plum)]">
      {imageUrl && failedImageUrl !== imageUrl ? (
        <Image
          src={imageUrl}
          alt={`${user.name || "User"} profile`}
          fill
          sizes="40px"
          className="object-cover"
          unoptimized
          onError={() => setFailedImageUrl(imageUrl)}
        />
      ) : (
        initials || "A"
      )}
    </span>
  );
}

export function DashboardLoading({ message = "Verifying your session" }) {
  return (
    <main className="container-shell flex min-h-[60vh] items-center justify-center py-12">
      <div
        role="status"
        className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] px-5 py-4 text-sm font-medium text-[var(--muted)] shadow-sm"
      >
        <span className="size-5 animate-spin rounded-full border-2 border-[var(--brand-lilac)] border-t-[var(--brand-primary)]" />
        {message}
      </div>
    </main>
  );
}

export function useDashboardSession() {
  const context = useContext(DashboardSessionContext);
  if (!context) {
    throw new Error("useDashboardSession must be used within DashboardShell.");
  }
  return context;
}

export function DashboardShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { status, user, accessToken, refresh, updateUser } = useAppSession();
  const session = status === "authenticated" ? { user, accessToken } : null;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    try { return window.localStorage.getItem("mentorlagbe:sidebar-collapsed") === "true"; } catch { return false; }
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    try { window.localStorage.setItem("mentorlagbe:sidebar-collapsed", String(sidebarCollapsed)); } catch {}
  }, [sidebarCollapsed]);

  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === "Escape") setMobileSidebarOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  async function handleSignOut() {
    await authClient.signOut();
    clearStoredAuthToken();
    window.dispatchEvent(new Event("mentorlagbe:session-signed-out"));
    router.push("/");
  }

  const notifyProfileUpdated = useCallback((user) => {
    window.dispatchEvent(
      new CustomEvent("mentorlagbe:profile-updated", { detail: { user } }),
    );
  }, []);

  const refreshSession = useCallback(async () => {
    const refreshedSession = await refresh();
    notifyProfileUpdated(refreshedSession.user);
    return refreshedSession;
  }, [notifyProfileUpdated, refresh]);

  const updateDashboardUser = useCallback(
    (user) => {
      updateUser(user);
      notifyProfileUpdated(user);
    },
    [notifyProfileUpdated, updateUser],
  );

  const redirectPath =
    status === "authenticated" && session
      ? getRoleRedirect(pathname, session.user.role)
      : null;

  useEffect(() => {
    if (redirectPath) router.replace(redirectPath);
  }, [redirectPath, router]);

  useEffect(() => {
    if (status === "unauthenticated") {
      toast.error("Please sign in to continue");
      router.replace("/sign-in");
    }
  }, [router, status]);

  if (status === "loading" || status === "unauthenticated" || redirectPath) {
    return (
      <DashboardLoading
        message={redirectPath ? "Opening your role dashboard" : undefined}
      />
    );
  }

  if (!session) {
    return (
      <main className="container-shell flex min-h-[60vh] items-center justify-center py-12">
        <section className="w-full max-w-lg rounded-panel border border-[var(--border)] bg-[var(--surface-card)] p-6 text-center shadow-sm sm:p-8">
          <h1 className="text-xl font-semibold text-[var(--charcoal)]">
            Dashboard unavailable
          </h1>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            We could not verify your account right now. Check your connection
            and try again.
          </p>
          <button
            type="button"
            onClick={() => {
              void refresh();
            }}
            className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
          >
            Retry
          </button>
        </section>
      </main>
    );
  }

  const profile = session.user;
  const navLinks = navigationByRole[profile.role];
  const roleTitle = roleTitles[profile.role];

  return (
    <DashboardSessionContext.Provider
      value={{
        user: profile,
        accessToken: session.accessToken,
        refreshSession,
        updateDashboardUser,
      }}
    >
      <div className="container-shell flex min-h-[calc(100vh-var(--navbar-height))] flex-col py-5 sm:py-7">
        {mobileSidebarOpen && (
          <button
            type="button"
            aria-label="Close dashboard menu"
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-x-0 bottom-0 top-[var(--navbar-height)] z-40 bg-[var(--charcoal)]/40 md:hidden"
          />
        )}

        <div className="flex flex-1 items-start gap-0 md:gap-5">
          <aside
            id="dashboard-sidebar"
            aria-label={`${roleTitle} dashboard sidebar`}
            className={`fixed bottom-0 left-0 top-[var(--navbar-height)] z-50 h-auto w-[min(18rem,calc(100vw-2.5rem))] flex-col overflow-y-auto border-r border-[var(--border)] bg-[var(--surface-card)] p-4 shadow-xl transition-[width,transform] duration-200 md:sticky md:top-[var(--navbar-height)] md:h-[calc(100vh-var(--navbar-height))] md:min-h-0 md:shrink-0 md:translate-x-0 md:rounded-2xl md:border md:shadow-sm md:flex ${
              mobileSidebarOpen
                ? "flex translate-x-0"
                : "hidden -translate-x-full"
            } ${sidebarCollapsed ? "md:w-20" : "md:w-64"}`}
            onKeyDown={(event) => {
              if (event.key === "Escape") setMobileSidebarOpen(false);
            }}
          >
            <div className="flex min-h-12 items-center justify-between gap-2">
              <Logo compact={sidebarCollapsed} />
              <button
                type="button"
                aria-label="Close dashboard menu"
                onClick={() => setMobileSidebarOpen(false)}
                className="grid size-9 place-items-center rounded-lg text-[var(--muted)] hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] md:hidden"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-5"
                >
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {!sidebarCollapsed && <div className="mt-5 flex items-center gap-3 rounded-xl bg-[var(--surface)] p-3">
              <ProfileAvatar user={profile} />
              <div className="min-w-0"><p className="truncate text-sm font-semibold text-[var(--charcoal)]">{profile.name || profile.email}</p><p className="text-xs text-[var(--muted)]">{roleTitle}</p></div>
            </div>}

            <p
              className={`mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted)] ${
                sidebarCollapsed ? "md:sr-only" : ""
              }`}
            >
              Workspace
            </p>
            <nav className="mt-3" aria-label="Dashboard navigation">
              <ul className="space-y-1.5">
                {navLinks.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== dashboardPaths[profile.role] &&
                      pathname.startsWith(`${item.href}/`));
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={item.label}
                        title={sidebarCollapsed ? item.label : undefined}
                        onClick={() => setMobileSidebarOpen(false)}
                        className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                          isActive
                            ? "bg-[var(--lavender)] text-[var(--brand-plum)]"
                            : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--charcoal)]"
                        }`}
                      >
                        <DashboardIcon name={item.icon} />
                        <span
                          className={
                            sidebarCollapsed ? "md:hidden" : "truncate"
                          }
                        >
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div
              className={`mt-auto border-t border-[var(--border)] pt-4 ${
                sidebarCollapsed ? "md:border-0 md:pt-0" : ""
              }`}
            >
              {!sidebarCollapsed && (
                <p className="flex items-center gap-1.5 truncate px-2 text-xs text-[var(--muted)]">
                  Signed in as {roleTitle}
                  {typeof profile.plan === "string" && profile.plan.toLowerCase() === "pro" && (
                    <Badge variant="warning" className="px-1.5 py-0">Pro</Badge>
                  )}
                </p>
              )}
              <button type="button" onClick={handleSignOut} className="mt-3 flex min-h-10 w-full items-center rounded-xl px-3 text-sm font-semibold text-red-700 hover:bg-red-50" title="Sign out">
                <span className="truncate">Sign Out</span>
              </button>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <header className="sticky top-[var(--navbar-height)] z-30 flex min-h-[4.25rem] items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)]/95 px-3 shadow-sm backdrop-blur sm:gap-3 sm:px-5">
              <button
                type="button"
                aria-label="Open dashboard menu"
                aria-controls="dashboard-sidebar"
                aria-expanded={mobileSidebarOpen}
                onClick={() => setMobileSidebarOpen(true)}
                className="grid size-10 shrink-0 place-items-center rounded-xl text-[var(--charcoal)] hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] md:hidden"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-5"
                >
                  <path
                    d="M4 6h16M4 12h16M4 18h16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label={
                  sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
                }
                aria-controls="dashboard-sidebar"
                onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
                className="hidden size-10 shrink-0 place-items-center rounded-xl text-[var(--charcoal)] hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] md:grid"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-5"
                >
                  <path
                    d="M4 5.5h16v13H4zM9 5.5v13"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[var(--charcoal)] sm:text-base">
                  MentorLagbe Dashboard
                </p>
                <p className="hidden truncate text-xs text-[var(--muted)] sm:block">
                  Your workspace and account overview
                </p>
              </div>

              <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
                <ProfileAvatar user={profile} />
                <div className="min-w-0 max-w-[6.5rem] sm:max-w-40">
                  <p className="truncate text-xs font-semibold text-[var(--charcoal)] sm:text-sm">
                    {profile.name || profile.email}
                  </p>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-flex rounded-full bg-[var(--lavender)] px-2 py-0.5 text-[10px] font-semibold text-[var(--brand-plum)] sm:text-xs">
                      {roleTitle}
                    </span>
                    {typeof profile.plan === "string" && profile.plan.toLowerCase() === "pro" && (
                      <Badge variant="warning" className="px-1.5 py-0">Pro</Badge>
                    )}
                  </span>
                </div>
              </div>
            </header>

            <main className="min-w-0 py-5 sm:py-7">{children}</main>
          </div>
        </div>
      </div>
    </DashboardSessionContext.Provider>
  );
}
