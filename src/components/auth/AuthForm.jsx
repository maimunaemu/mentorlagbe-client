"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";
import { authClient, getAuthApiBaseUrl } from "@/lib/auth-client";
import { useAppSession } from "@/components/providers/SessionProvider";
import { Button } from "@/components/ui/Button";
import { SHOW_GOOGLE_AUTH } from "@/config/auth";

const dashboardPaths = {
  student: "/dashboard/student",
  tutor: "/dashboard/tutor",
  admin: "/dashboard/admin",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordMinimumLength = 6;

const inputClasses =
  "mt-1.5 block h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-card)] px-3.5 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15 disabled:cursor-not-allowed disabled:bg-[var(--surface)]";

function FieldError({ id, children }) {
  if (!children) return null;

  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-700">
      {children}
    </p>
  );
}

function PasswordField({
  autoComplete,
  disabled,
  error,
  onChange,
  showPassword,
  setShowPassword,
  value,
}) {
  return (
    <div>
      <label
        htmlFor="password"
        className="block text-sm font-semibold text-[var(--charcoal)]"
      >
        Password
      </label>
      <div className="relative mt-1.5">
        <input
          autoComplete={autoComplete}
          className={`${inputClasses} mt-0 pr-14`}
          id="password"
          name="password"
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "password-error" : undefined}
          disabled={disabled}
        />
        <button
          type="button"
          onClick={() => setShowPassword((visible) => !visible)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          className="absolute inset-y-0 right-2 grid w-10 place-items-center rounded-lg text-[var(--muted)] transition hover:bg-[var(--lavender)] hover:text-[var(--brand-plum)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
        >
          {showPassword ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
            >
              <path
                d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.7 10.7 0 0 1 12 5c5.2 0 8.6 4.7 9.5 6.2a1.5 1.5 0 0 1 0 1.6 15.6 15.6 0 0 1-3.2 3.6M6.2 6.2a16.4 16.4 0 0 0-3.7 5 1.5 1.5 0 0 0 0 1.6C3.4 14.3 6.8 19 12 19c.9 0 1.8-.1 2.6-.4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
            >
              <path
                d="M2.5 12s3.4-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.4 6.5-9.5 6.5S2.5 12 2.5 12Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <circle
                cx="12"
                cy="12"
                r="2.5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
            </svg>
          )}
        </button>
      </div>
      <FieldError id="password-error">{error}</FieldError>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="size-5">
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.8a20 20 0 0 0 0 17.8l6.8-5.2Z"
      />
      <path
        fill="#EA4335"
        d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4Z"
      />
    </svg>
  );
}

function getErrorMessage(error, fallback) {
  if (error?.code === "INVALID_EMAIL_OR_PASSWORD") {
    return "The email address or password is incorrect.";
  }
  if (error?.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
    return "An account with this email already exists. Sign in instead.";
  }
  if (typeof error?.message === "string" && error.message.trim()) {
    return error.message;
  }
  return fallback;
}

export function AuthForm({ mode }) {
  const isSignUp = mode === "sign-up";
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refresh } = useAppSession();
  const requestedRole = searchParams.get("role");
  const submissionLock = useRef(false);
  const redirectTimer = useRef(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(() =>
    isSignUp && ["student", "tutor"].includes(requestedRole)
      ? requestedRole
      : "",
  );
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const [authErrorDismissed, setAuthErrorDismissed] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [googleStatus, setGoogleStatus] = useState("checking");

  useEffect(() => {
    let active = true;

    fetch(`${getAuthApiBaseUrl()}/api/auth/config`, {
      cache: "no-store",
      credentials: "include",
      headers: { Accept: "application/json" },
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("OAuth configuration unavailable.");
        return response.json();
      })
      .then((configuration) => {
        if (!active) return;
        if (typeof configuration.googleOAuthEnabled !== "boolean") {
          throw new Error("OAuth configuration unavailable.");
        }
        setGoogleStatus(
          configuration.googleOAuthEnabled ? "enabled" : "disabled",
        );
      })
      .catch(() => {
        if (active) setGoogleStatus("unavailable");
      });

    return () => {
      active = false;
      if (redirectTimer.current) window.clearTimeout(redirectTimer.current);
    };
  }, []);

  function clearNoticeAndError(field) {
    setAuthErrorDismissed(true);
    setNotice(null);
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validateForm() {
    const nextErrors = {};
    const normalizedEmail = email.trim();

    if (!emailPattern.test(normalizedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < passwordMinimumLength) {
      nextErrors.password = `Password must contain at least ${passwordMinimumLength} characters.`;
    }
    if (isSignUp) {
      if (!name.trim()) nextErrors.name = "Enter your full name.";
      if (!role) nextErrors.role = "Choose Student or Tutor.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submissionLock.current || !validateForm()) return;

    submissionLock.current = true;
    setAuthErrorDismissed(true);
    setPendingAction("email");
    setNotice(null);
    let succeeded = false;

    try {
      const request = isSignUp
        ? await authClient.signUp.email({
            name: name.trim(),
            email: email.trim(),
            password,
            role,
          })
        : await authClient.signIn.email({
            email: email.trim(),
            password,
          });

      if (request.error) {
        const message = getErrorMessage(
          request.error,
          isSignUp
            ? "We could not create your account. Please try again."
            : "We could not sign you in. Please check your details and try again.",
        );
        setNotice({
          type: "error",
          message,
        });
        toast.error(message);
        return;
      }

      window.dispatchEvent(new Event("mentorlagbe:session-updated"));
      const session = await Promise.race([
        refresh(),
        new Promise((_, reject) =>
          window.setTimeout(
            () => reject(new Error("Could not load your session, please try again")),
            8000,
          ),
        ),
      ]);
      const user = session?.user;
      if (!user?.role) {
        throw new Error("Could not load your session, please try again");
      }
      const destination = dashboardPaths[user.role];
      if (!destination) {
        throw new Error("Your account does not have a supported role.");
      }

      succeeded = true;
      setPendingAction("redirect");
      const message = isSignUp
        ? "Your account is ready. Opening your dashboard…"
        : "You are signed in. Opening your dashboard…";
      setNotice({
        type: "success",
        message,
      });
      toast.success(message);

      if (isSignUp) {
        redirectTimer.current = window.setTimeout(
          () => {
            router.replace(destination);
            router.refresh();
          },
          650,
        );
      } else {
        router.replace(destination);
        router.refresh();
      }
    } catch (error) {
      const message = getErrorMessage(
        error,
        isSignUp
          ? "We could not create your account. Please try again."
          : "We could not verify your account. Please try again.",
      );
      setNotice({
        type: "error",
        message,
      });
      toast.error(message);
    } finally {
      if (!succeeded) {
        submissionLock.current = false;
        setPendingAction(null);
      }
    }
  }

  async function handleGoogleSignIn() {
    if (submissionLock.current) return;
    if (isSignUp && !role) {
      setErrors((current) => ({ ...current, role: "Choose Student or Tutor." }));
      return;
    }

    submissionLock.current = true;
    setAuthErrorDismissed(true);
    setPendingAction("google");
    setNotice(null);

    try {
      const clientOrigin = window.location.origin;
      const request = await authClient.signIn.social({
        provider: "google",
        callbackURL: new URL("/dashboard", clientOrigin).toString(),
        newUserCallbackURL: new URL("/dashboard", clientOrigin).toString(),
        errorCallbackURL: new URL("/sign-in?error=google", clientOrigin).toString(),
        ...(isSignUp ? { additionalData: { role } } : {}),
      });

      if (request.error) {
        const message = getErrorMessage(
          request.error,
          "Google authentication could not be started. Please try again.",
        );
        setNotice({
          type: "error",
          message,
        });
        toast.error(message);
      } else if (request.data?.url && !request.data.redirect) {
        window.location.assign(request.data.url);
        return;
      }
    } catch (error) {
      const message = getErrorMessage(
        error,
        "Google authentication could not be started. Please try again.",
      );
      setNotice({
        type: "error",
        message,
      });
      toast.error(message);
    }

    submissionLock.current = false;
    setPendingAction(null);
  }

  const googleMessage =
    googleStatus === "disabled"
      ? "Google sign-in requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET on the server."
      : googleStatus === "unavailable"
        ? "Google sign-in availability could not be checked. Try again later."
        : googleStatus === "checking"
          ? "Checking Google sign-in availability…"
          : null;
  useEffect(() => {
    if (searchParams.get("error") === "google" && !authErrorDismissed) {
      toast.error("Google authentication could not be completed. Try again or use email and password.");
    }
  }, [authErrorDismissed, searchParams]);
  const visibleNotice =
    notice ||
    (searchParams.get("error") === "google" && !authErrorDismissed
      ? {
          type: "error",
          message:
            "Google authentication could not be completed. Try again or use your email and password.",
        }
      : null);

  return (
    <main className="bg-[var(--surface)] px-4 py-8 sm:px-6 sm:py-12">
      <div className="container-shell grid min-h-[68vh] max-w-6xl items-center gap-7 lg:grid-cols-[.9fr_1.1fr] lg:gap-10">
        <aside className="relative hidden min-h-[38rem] overflow-hidden rounded-3xl bg-[#1e1b4b] p-9 text-white lg:flex lg:flex-col lg:justify-between xl:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 size-72 rounded-full border-[40px] border-white/10"
          />
          <div className="relative z-10 inline-flex w-fit rounded-xl border border-white/15 bg-white/10 px-4 py-3">
            <Logo variant="onDark" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-lilac)]">
              Learn with intention
            </p>
            <h2 className="mt-4 max-w-md font-heading text-3xl font-bold leading-tight tracking-[-0.03em] xl:text-4xl">
              {isSignUp
                ? "Make room for your next big idea."
                : "Your next learning step starts here."}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
              Find a tutor, share your expertise, and keep your learning journey
              organized in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {[
                "Thoughtful matches",
                "Clear tuition details",
                "Made for Bangladesh",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white/85"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <p className="relative z-10 text-xs text-white/60">
            MentorLagbe · Smart tuition and mentorship
          </p>
        </aside>

        <section
          aria-labelledby="auth-heading"
          className={`mx-auto w-full rounded-3xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-[var(--card-shadow)] sm:p-8 ${
            isSignUp ? "max-w-xl" : "max-w-lg"
          }`}
        >
          <div className="flex justify-center">
            <Logo />
          </div>

          <div className="mt-7 text-center">
            <h1
              id="auth-heading"
              className="text-2xl font-bold tracking-[-0.025em] text-[var(--charcoal)]"
            >
              {isSignUp ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {isSignUp
                ? "Join thousands of learners and educators across Bangladesh"
                : "Sign in to your MentorLagbe account"}
            </p>
          </div>

          {visibleNotice && (
            <p
              role={visibleNotice.type === "error" ? "alert" : "status"}
              aria-live="polite"
              className={`mt-5 rounded-xl border px-3.5 py-3 text-sm leading-5 ${
                visibleNotice.type === "error"
                  ? "border-red-200 bg-red-50 text-red-800"
                  : "border-emerald-200 bg-emerald-50 text-emerald-800"
              }`}
            >
              {visibleNotice.message}
            </p>
          )}

        <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit}>
          {isSignUp && (
            <div>
              <label
                htmlFor="full-name"
                className="block text-sm font-semibold text-[var(--charcoal)]"
              >
                Full Name
              </label>
              <input
                autoComplete="name"
                className={inputClasses}
                id="full-name"
                name="name"
                type="text"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  clearNoticeAndError("name");
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                disabled={Boolean(pendingAction)}
              />
              <FieldError id="name-error">{errors.name}</FieldError>
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-[var(--charcoal)]"
            >
              Email Address
            </label>
            <input
              autoComplete="email"
              className={inputClasses}
              id="email"
              name="email"
              type="email"
              inputMode="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                clearNoticeAndError("email");
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              disabled={Boolean(pendingAction)}
            />
            <FieldError id="email-error">{errors.email}</FieldError>
          </div>

          <PasswordField
            autoComplete={isSignUp ? "new-password" : "current-password"}
            disabled={Boolean(pendingAction)}
            error={errors.password}
            onChange={(event) => {
              setPassword(event.target.value);
              clearNoticeAndError("password");
            }}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            value={password}
          />

          {isSignUp && (
            <fieldset
              aria-invalid={Boolean(errors.role)}
              aria-describedby={errors.role ? "role-error" : undefined}
            >
              <legend className="text-sm font-semibold text-[var(--charcoal)]">
                I am joining as
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {["student", "tutor"].map((option) => {
                  const selected = role === option;
                  const label =
                    option.charAt(0).toUpperCase() + option.slice(1);

                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setRole(option);
                        clearNoticeAndError("role");
                      }}
                      disabled={Boolean(pendingAction)}
                      className={`min-h-12 rounded-xl border px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${
                        selected
                          ? "border-[var(--brand-primary)] bg-[var(--lavender)] text-[var(--brand-plum)] shadow-sm"
                          : "border-[var(--border)] bg-[var(--surface-card)] text-[var(--muted)] hover:border-[var(--brand-lilac)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <FieldError id="role-error">{errors.role}</FieldError>
            </fieldset>
          )}

          <Button
            type="submit"
            disabled={Boolean(pendingAction)}
            loading={pendingAction === "email" || pendingAction === "redirect"}
            className="mt-1 h-12 w-full rounded-xl"
          >
            {pendingAction === "redirect"
              ? "Opening your dashboard…"
              : pendingAction === "email"
                ? isSignUp
                  ? "Creating account…"
                  : "Signing in…"
                : isSignUp
                  ? "Create account"
                  : "Sign in"}
          </Button>
        </form>

        {SHOW_GOOGLE_AUTH && <>
        <div className="my-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-[var(--border)]" />
          <span className="text-xs font-semibold tracking-[0.12em] text-[var(--muted)]">
            OR
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <Button
          variant="secondary"
          disabled={googleStatus !== "enabled" || Boolean(pendingAction)}
          loading={pendingAction === "google"}
          onClick={handleGoogleSignIn}
          className="h-12 w-full rounded-xl"
        >
          {pendingAction === "google" ? (
            "Connecting to Google…"
          ) : (
            <>
              <GoogleIcon />
              {isSignUp ? "Sign up with Google" : "Sign in with Google"}
            </>
          )}
        </Button>
        {googleMessage && (
          <p className="mt-2.5 text-center text-xs leading-5 text-[var(--muted)]">
            {googleMessage}
          </p>
        )}
        </>}

        <p className="mt-6 text-center text-sm text-[var(--muted)]">
          {isSignUp ? (
            <>
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="font-bold text-[var(--brand-primary)] hover:text-[var(--brand-primary-dark)] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
              >
                Sign in
              </Link>
            </>
          ) : (
            <>
              Don&apos;t have an account?{" "}
              <Link
                href="/sign-up"
                className="font-bold text-[var(--brand-primary)] hover:text-[var(--brand-primary-dark)] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
              >
                Sign up
              </Link>
            </>
          )}
          </p>
        </section>
      </div>
    </main>
  );
}

export function AuthFormFallback() {
  return (
    <main className="flex min-h-[68vh] items-center justify-center bg-[var(--surface)] px-4 py-10 sm:px-6 sm:py-14">
      <section
        role="status"
        className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface-card)] p-8 text-center shadow-[var(--card-shadow)]"
      >
        <div className="flex justify-center">
          <Logo />
        </div>
        <p className="mt-7 text-sm text-[var(--muted)]">
          Preparing secure sign-in…
        </p>
      </section>
    </main>
  );
}
