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
  const [imageFailed, setImageFailed] = useState(false);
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
      {image && !imageFailed ? (
        <Image
          src={image}
          alt=""
          fill
          sizes="36px"
          unoptimized
          className="object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        initials || "U"
      )}
    </span>
  );
}

function AccountLinks({ profile, onSignOut, compact = false }) {
  const dashboardPath = dashboardPaths[profile.role];
  const plan = typeof profile.plan === "string" ? profile.plan.toLowerCase() : "";
  return (
    <div className={compact ? "grid gap-2" : "flex items-center gap-2"}>
      <Link
        href={dashboardPath}
        className="inline-flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-[var(--charcoal)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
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
      >
        Update profile
      </Link>
      <Button
        variant="secondary"
        size="sm"
        onClick={onSignOut}
        className={compact ? "w-full" : ""}
      >
        Sign out
      </Button>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [sessionStatus, setSessionStatus] = useState("checking");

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

  async function handleSignOut() {
    try {
      const result = await authClient.signOut();
      if (result.error) {
        throw new Error("We could not sign you out. Please try again.");
      }
      setProfile(null);
      setSessionStatus("guest");
      setMobileOpen(false);
      toast.success("You have signed out.");
      router.push("/");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Sign out failed. Try again.",
      );
    }
  }

  function closeMobileMenu() {
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 shadow-sm backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="container-shell grid min-h-18 grid-cols-[1fr_auto] items-center gap-3 lg:grid-cols-[auto_1fr_auto]"
      >
        <Logo />

        <div className="hidden min-w-0 items-center justify-center gap-1 lg:flex xl:gap-2">
          {navigation.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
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

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {sessionStatus === "authenticated" && profile ? (
            <AccountLinks profile={profile} onSignOut={handleSignOut} />
          ) : sessionStatus === "checking" ? (
            <span role="status" className="px-3 text-xs text-[var(--muted)]">
              Checking account…
            </span>
          ) : sessionStatus === "unavailable" ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => window.location.reload()}
            >
              Retry account check
            </Button>
          ) : (
            <>
              <Button href="/sign-in" variant="secondary" size="sm">
                Sign in
              </Button>
              <Button href="/sign-up" size="sm">
                Sign up
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface-card)] text-[var(--charcoal)] transition hover:bg-[var(--lavender)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMobileOpen((current) => !current)}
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

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--border)] bg-[var(--surface-card)] px-5 pb-5 pt-3 sm:px-8 lg:hidden"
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
                <AccountLinks
                  profile={profile}
                  onSignOut={handleSignOut}
                  compact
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
      )}
    </header>
  );
}
