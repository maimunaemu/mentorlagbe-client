"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { authClient } from "@/lib/auth-client";
import {
  DashboardAuthenticationError,
  getVerifiedDashboardSession,
} from "@/lib/dashboard-api";
import { Badge } from "@/components/ui/Primitives";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Browse Tuitions", href: "/tuitions" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

const dashboardPaths = {
  student: "/dashboard/student",
  tutor: "/dashboard/tutor",
  admin: "/dashboard/admin",
};

function isActivePath(pathname, href) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function getImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const image = value.trim();
  if (image.startsWith("/") && !image.startsWith("//")) return image;
  try {
    const url = new URL(image);
    return url.protocol === "https:" || url.protocol === "http:" ? image : null;
  } catch {
    return null;
  }
}

function Avatar({ user }) {
  const [failedImageUrl, setFailedImageUrl] = useState("");
  const image = getImageUrl(user.image);
  const initials = (user.name || user.email || "Account")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();

  return (
    <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--lavender)] text-xs font-bold text-[var(--brand-plum)]">
      {image && failedImageUrl !== image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes="36px"
          unoptimized
          className="object-cover"
          onError={() => setFailedImageUrl(image)}
        />
      ) : (
        initials || "U"
      )}
    </span>
  );
}

function MobileAccountLinks({ profile, onSignOut, onNavigate }) {
  const dashboardPath = dashboardPaths[profile.role];
  const plan = typeof profile.plan === "string" ? profile.plan.toLowerCase() : "";
  return (
    <div className="grid gap-2">
      <Link
        href={dashboardPath}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-[var(--charcoal)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
        onClick={onNavigate}
      >
        <Avatar user={profile} />
        <span className="min-w-0 text-left">
          <span className="block max-w-36 truncate">
            {profile.name || profile.email}
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
            {profile.role}
            {plan === "pro" && (
              <Badge variant="warning" className="px-1.5 py-0">
                Pro
              </Badge>
            )}
          </span>
        </span>
      </Link>
      <Link
        href="/dashboard/profile"
        className="inline-flex min-h-10 items-center rounded-xl px-3 text-sm font-semibold text-[var(--muted)] transition hover:bg-[var(--lavender)] hover:text-[var(--charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
        onClick={onNavigate}
      >
        Update profile
      </Link>
      <Button variant="secondary" onClick={onSignOut} className="w-full">
        Sign out
      </Button>
    </div>
  );
}

function AccountMenu({ pathname, profile, onSignOut }) {
  const dashboardPath = dashboardPaths[profile.role];
  const plan = typeof profile.plan === "string" ? profile.plan.toLowerCase() : "";

  function closeMenu(event) {
    event.currentTarget.closest("details")?.removeAttribute("open");
  }

  function handleSignOut(event) {
    closeMenu(event);
    onSignOut();
  }

  return (
    <details className="group relative">
      <summary
        aria-label="Open account menu"
        className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-xl px-2 text-sm font-semibold text-[var(--charcoal)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] [&::-webkit-details-marker]:hidden"
      >
        <Avatar user={profile} />
        <span className="max-w-32 text-left">
          <span className="block truncate">{profile.name || profile.email}</span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
            <Badge className="px-1.5 py-0 capitalize">{profile.role}</Badge>
            {plan === "pro" && (
              <Badge variant="warning" className="px-1.5 py-0">
                Pro
              </Badge>
            )}
          </span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="size-4 shrink-0 text-[var(--muted)] transition group-open:rotate-180"
        >
          <path
            d="m5 7.5 5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </summary>
      <div className="absolute right-0 top-[calc(100%+0.5rem)] z-[60] w-56 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-2 shadow-card">
        <Link
          href={dashboardPath}
          onClick={closeMenu}
          className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
            pathname === dashboardPath
              ? "text-[var(--brand-primary)]"
              : "text-[var(--charcoal)]"
          }`}
        >
          Dashboard
        </Link>
        <Link
          href="/dashboard/profile"
          onClick={closeMenu}
          className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--charcoal)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
        >
          Update Profile
        </Link>
        <div className="my-1 border-t border-[var(--border)]" />
        <button
          type="button"
          onClick={handleSignOut}
          className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-700 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:text-red-300 dark:hover:bg-red-950"
        >
          Sign Out
        </button>
      </div>
    </details>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenu, setMobileMenu] = useState({ pathname, open: false });
  const mobileOpen = mobileMenu.pathname === pathname && mobileMenu.open;
  const [profile, setProfile] = useState(null);
  const [sessionStatus, setSessionStatus] = useState("checking");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 8);
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") setMobileMenu({ pathname, open: false });
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen, pathname]);

  useEffect(() => {
    let active = true;
    getVerifiedDashboardSession()
      .then(({ user }) => {
        if (!active) return;
        setProfile(user);
        setSessionStatus("authenticated");
      })
      .catch((error) => {
        if (!active) return;
        if (error instanceof DashboardAuthenticationError) {
          setSessionStatus("guest");
        } else {
          setSessionStatus("unavailable");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function handleProfileUpdated(event) {
      const updatedProfile = event.detail?.user;
      if (
        !updatedProfile ||
        typeof updatedProfile.email !== "string" ||
        !dashboardPaths[updatedProfile.role]
      ) {
        return;
      }
      setProfile(updatedProfile);
      setSessionStatus("authenticated");
    }

    window.addEventListener("mentorlagbe:profile-updated", handleProfileUpdated);
    async function handleSessionUpdated() {
      try {
        const { user } = await getVerifiedDashboardSession();
        setProfile(user);
        setSessionStatus("authenticated");
      } catch {
        setProfile(null);
        setSessionStatus("guest");
      }
    }
    window.addEventListener("mentorlagbe:session-updated", handleSessionUpdated);
    return () => {
      window.removeEventListener("mentorlagbe:session-updated", handleSessionUpdated);
      window.removeEventListener(
        "mentorlagbe:profile-updated",
        handleProfileUpdated,
      );
    };
  }, []);

  async function handleSignOut() {
    try {
      const result = await authClient.signOut();
      if (result.error) {
        throw new Error("We could not sign you out. Please try again.");
      }
      setProfile(null);
      setSessionStatus("guest");
      window.dispatchEvent(new Event("mentorlagbe:session-signed-out"));
      setMobileMenu({ pathname, open: false });
      toast.success("You have signed out.");
      router.push("/");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Sign out failed. Try again.",
      );
    }
  }

  function closeMobileMenu() {
    setMobileMenu({ pathname, open: false });
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-xl transition-shadow duration-200 ${
        isScrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="container-shell grid min-h-18 grid-cols-[auto_1fr_auto] items-center gap-2 md:gap-3"
      >
        <Logo />

        <div className="hidden min-w-0 items-center justify-center gap-0 md:flex lg:gap-1">
          {navigation.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-xl px-2 py-2 text-xs font-semibold transition lg:px-3 lg:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                  active
                    ? "bg-[var(--lavender)] text-[var(--brand-primary)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--charcoal)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden min-w-0 items-center justify-end gap-1 md:flex lg:gap-2">
          <ThemeToggle />
          {sessionStatus === "authenticated" && profile ? (
            <AccountMenu
              pathname={pathname}
              profile={profile}
              onSignOut={handleSignOut}
            />
          ) : sessionStatus === "checking" ? (
            <span
              role="status"
              className="px-1 text-[10px] text-[var(--muted)] lg:px-2 lg:text-xs"
            >
              Checking account…
            </span>
          ) : sessionStatus === "unavailable" ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => window.location.reload()}
              className="px-2 text-xs"
            >
              Retry account check
            </Button>
          ) : (
            <>
              <Button
                href="/sign-in"
                variant="secondary"
                size="sm"
                className="px-3"
              >
                Sign in
              </Button>
              <Button href="/sign-up" size="sm" className="px-3">
                Sign up
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface-card)] text-[var(--charcoal)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          onClick={() =>
            setMobileMenu((current) => ({
              pathname,
              open: !(current.pathname === pathname && current.open),
            }))
          }
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
            {mobileOpen ? (
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      <div
        id="mobile-navigation"
        inert={!mobileOpen}
        className={`absolute inset-x-0 top-full z-40 origin-top border-b border-[var(--border)] bg-[var(--surface-card)] px-5 pb-5 pt-3 shadow-card transition duration-200 sm:px-8 md:hidden ${
          mobileOpen
            ? "visible translate-y-0 scale-y-100 opacity-100"
            : "invisible -translate-y-2 scale-y-95 opacity-0"
        }`}
      >
          <nav aria-label="Mobile navigation" className="container-shell flex flex-col">
            {navigation.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`border-b border-[var(--border)] py-3 text-sm font-semibold ${
                    active ? "text-[var(--brand-primary)]" : "text-[var(--charcoal)]"
                  }`}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-[var(--muted)]">
                Appearance
              </span>
              <ThemeToggle />
            </div>
            {sessionStatus === "authenticated" && profile ? (
              <div className="mt-4 border-t border-[var(--border)] pt-4">
                <MobileAccountLinks
                  profile={profile}
                  onSignOut={handleSignOut}
                  onNavigate={closeMobileMenu}
                />
              </div>
            ) : sessionStatus === "guest" ? (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button
                  href="/sign-in"
                  variant="secondary"
                  onClick={closeMobileMenu}
                >
                  Sign in
                </Button>
                <Button href="/sign-up" onClick={closeMobileMenu}>
                  Sign up
                </Button>
              </div>
            ) : (
              <p role="status" className="mt-4 text-sm text-[var(--muted)]">
                {sessionStatus === "checking"
                  ? "Checking account…"
                  : "Account status is unavailable. Refresh to try again."}
              </p>
            )}
          </nav>
      </div>
    </header>
  );
}
