"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useDashboardSession } from "@/components/dashboard/DashboardShell";
import { Badge, Card, SectionHeading } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import {
  DashboardApiError,
  DashboardAuthenticationError,
  DashboardRecordsError,
} from "@/lib/dashboard-api";
import {
  getCurrentProfile,
  updateCurrentProfile,
  uploadProfileImage,
} from "@/lib/profile-api";
import { getPhoneError } from "@/lib/validation";

const imageTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const maximumImageSize = 5 * 1024 * 1024;
const inputClassName =
  "mt-1.5 block w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] px-3.5 py-3 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15";

function normalizeProfile(profile) {
  return {
    name: profile.name || "",
    email: profile.email || "",
    image: profile.image || "",
    role: profile.role,
    phone: profile.phone || "",
    bio: profile.bio || "",
    plan: profile.plan || "free",
    createdAt: profile.createdAt,
  };
}

function getImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  if (value.startsWith("blob:")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function getImageError(value) {
  if (!value) return "";
  if (value.length > 500) return "Image URL must be 500 characters or fewer.";
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? ""
      : "Enter an HTTPS image URL.";
  } catch {
    return "Enter an HTTPS image URL.";
  }
}

function getInitials(name, email) {
  const source = name || email || "Account";
  return source
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();
}

function formatMemberDate(value) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-BD", { dateStyle: "long" }).format(date);
}

function ProfileSkeleton() {
  return (
    <div role="status" aria-label="Loading profile" className="space-y-5">
      {Array.from({ length: 4 }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="h-40 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-6"
        >
          <div className="h-5 w-1/3 rounded bg-[var(--lavender)]" />
          <div className="mt-6 h-10 w-full rounded-xl bg-[var(--lavender)]" />
        </div>
      ))}
    </div>
  );
}

export function ProfileSettings() {
  const router = useRouter();
  const { accessToken, refreshSession, updateDashboardUser } =
    useDashboardSession();
  const fileInputRef = useRef(null);
  const [profile, setProfile] = useState(null);
  const [initialValues, setInitialValues] = useState(null);
  const [values, setValues] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [localPreview, setLocalPreview] = useState("");
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [nameTouched, setNameTouched] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);

  useEffect(() => {
    let active = true;
    getCurrentProfile(accessToken)
      .then((currentProfile) => {
        if (!active) return;
        const normalized = normalizeProfile(currentProfile);
        setProfile(currentProfile);
        setInitialValues(normalized);
        setValues(normalized);
        setStatus("ready");
      })
      .catch((error) => {
        if (!active) return;
        if (error instanceof DashboardAuthenticationError) {
          router.replace("/sign-in");
          return;
        }
        setErrorMessage(
          error instanceof DashboardRecordsError ||
            error instanceof DashboardApiError
            ? error.message
            : "Your profile could not be loaded.",
        );
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [accessToken, retryCount, router]);

  useEffect(
    () => () => {
      if (localPreview.startsWith("blob:")) URL.revokeObjectURL(localPreview);
    },
    [localPreview],
  );

  const dirty = useMemo(() => {
    if (!values || !initialValues) return false;
    return (
      Boolean(selectedFile) ||
      ["name", "phone", "bio", "image"].some(
        (field) => values[field] !== initialValues[field],
      )
    );
  }, [initialValues, selectedFile, values]);

  const nameError =
    values && (values.name.trim().length < 2 || values.name.trim().length > 80)
      ? "Full name must be between 2 and 80 characters."
      : "";
  const phoneError = values ? getPhoneError(values.phone) : "";
  const imageError = values ? getImageError(values.image) : "";
  const hasInvalidChanges =
    Boolean(nameError && values?.name !== initialValues?.name) ||
    Boolean(phoneError && values?.phone !== initialValues?.phone) ||
    Boolean(imageError && values?.image !== initialValues?.image);
  const imagePreview =
    localPreview || getImageUrl(values?.image);

  function updateValue(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!imageTypes.has(file.type)) {
      toast.error("Choose a JPEG, PNG, WebP, or GIF image.");
      event.target.value = "";
      return;
    }
    if (file.size > maximumImageSize) {
      toast.error("Choose an image that is 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    const preview = URL.createObjectURL(file);
    setSelectedFile(file);
    setLocalPreview(preview);
  }

  function removePhoto() {
    setSelectedFile(null);
    setLocalPreview("");
    updateValue("image", "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function resetForm() {
    if (!initialValues) return;
    setSelectedFile(null);
    setLocalPreview("");
    setValues(initialValues);
    setNameTouched(false);
    setPhoneTouched(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSave(event) {
    event.preventDefault();
    if (!values || !initialValues || !dirty || saving) return;
    setNameTouched(true);
    setPhoneTouched(true);
    if (hasInvalidChanges) {
      toast.error(nameError || phoneError || imageError);
      return;
    }

    setSaving(true);
    const changes = {};
    for (const field of ["name", "phone", "bio", "image"]) {
      if (values[field] !== initialValues[field]) changes[field] = values[field];
    }

    try {
      if (selectedFile) {
        setUploading(true);
        const uploadedUrl = await uploadProfileImage(accessToken, selectedFile);
        changes.image = uploadedUrl;
        setSelectedFile(null);
        setLocalPreview("");
        setValues((current) => ({ ...current, image: uploadedUrl }));
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
      if (Object.keys(changes).length === 0) return;

      const updatedProfile = await updateCurrentProfile(accessToken, changes);
      const normalized = normalizeProfile(updatedProfile);
      setProfile(updatedProfile);
      setInitialValues(normalized);
      setValues(normalized);
      try {
        await refreshSession();
      } catch {
        updateDashboardUser(updatedProfile);
      }
      toast.success("Your profile has been updated.");
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      toast.error(
        error instanceof Error
          ? error.message
          : "Your profile could not be updated. Please try again.",
      );
    } finally {
      setUploading(false);
      setSaving(false);
    }
  }

  if (status === "loading") return <ProfileSkeleton />;

  if (status === "error") {
    return (
      <section
        role="alert"
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-6"
      >
        <h1 className="text-lg font-semibold text-[var(--charcoal)]">
          Profile unavailable
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">{errorMessage}</p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            setStatus("loading");
            setRetryCount((count) => count + 1);
          }}
          className="mt-4"
        >
          Retry
        </Button>
      </section>
    );
  }

  if (!profile || !values || !initialValues) return null;

  const plan = String(profile.plan || "free").toLowerCase();
  const planLabel = plan === "pro" ? "Pro" : "Free";

  return (
    <section className="min-w-0 space-y-6">
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm sm:p-7">
        <SectionHeading
          eyebrow="Account settings"
          title="Update Profile"
          subtitle="Keep your profile details and contact information up to date."
        />
      </header>

      <form className="min-w-0 space-y-5" onSubmit={handleSave}>
        <Card className="min-w-0 p-5 sm:p-7">
          <div>
            <h2 className="text-lg font-semibold text-[var(--charcoal)]">
              Profile photo
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Choose a clear photo so people can recognize your account.
            </p>
          </div>
          <div className="mt-6 grid min-w-0 gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
            <div
              role="img"
              aria-label={imagePreview ? "Profile photo preview" : "Profile initials"}
              className="grid size-32 shrink-0 place-items-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--lavender)] bg-cover bg-center text-3xl font-bold text-[var(--brand-plum)] shadow-sm"
              style={
                imagePreview
                  ? { backgroundImage: `url("${imagePreview}")` }
                  : undefined
              }
            >
              {!imagePreview && getInitials(values.name, values.email)}
            </div>
            <div className="min-w-0">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                disabled={saving}
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Choose a new profile photo"
              />
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={saving}
                  onClick={() => fileInputRef.current?.click()}
                >
                  Upload new photo
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  disabled={saving || (!values.image && !selectedFile)}
                  onClick={removePhoto}
                >
                  Remove photo
                </Button>
              </div>
              <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
                JPEG, PNG, WebP, or GIF. Maximum size 5 MB. Your local preview
                appears immediately; saving uploads and updates your photo.
              </p>
              {uploading && (
                <p role="status" className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--brand-primary)]">
                  <span className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
                  Uploading photo…
                </p>
              )}
              <label className="mt-5 block">
                <span className="text-sm font-semibold text-[var(--charcoal)]">
                  Or paste image URL
                </span>
                <input
                  type="url"
                  value={values.image}
                  maxLength={500}
                  disabled={saving}
                  onChange={(event) => {
                    setSelectedFile(null);
                    setLocalPreview("");
                    updateValue("image", event.target.value);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  placeholder="https://example.com/photo.jpg"
                  aria-invalid={Boolean(imageError && values.image !== initialValues.image)}
                  className={inputClassName}
                />
              </label>
              {imageError && values.image !== initialValues.image && (
                <p role="alert" className="mt-1 text-xs text-red-700 dark:text-red-300">
                  {imageError}
                </p>
              )}
            </div>
          </div>
        </Card>

        <Card className="min-w-0 p-5 sm:p-7">
          <h2 className="text-lg font-semibold text-[var(--charcoal)]">
            Personal information
          </h2>
          <div className="mt-5 grid min-w-0 gap-5">
            <label className="block min-w-0">
              <span className="text-sm font-semibold text-[var(--charcoal)]">
                Full Name <span aria-hidden="true">*</span>
              </span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                value={values.name}
                disabled={saving}
                onChange={(event) => updateValue("name", event.target.value)}
                onBlur={() => setNameTouched(true)}
                aria-invalid={Boolean(nameTouched && nameError)}
                aria-describedby={nameTouched && nameError ? "profile-name-error" : undefined}
                className={inputClassName}
              />
              {nameTouched && nameError && (
                <span id="profile-name-error" role="alert" className="mt-1 block text-xs text-red-700 dark:text-red-300">
                  {nameError}
                </span>
              )}
            </label>

            <label className="block min-w-0">
              <span className="text-sm font-semibold text-[var(--charcoal)]">
                Email
              </span>
              <span className="relative mt-1.5 block">
                <input
                  type="email"
                  value={values.email}
                  readOnly
                  disabled={saving}
                  aria-describedby="email-readonly-note"
                  className={`${inputClassName} cursor-not-allowed bg-[var(--surface)] pr-11`}
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="absolute right-3.5 top-1/2 size-5 -translate-y-1/2 text-[var(--muted)]"
                >
                  <rect x="5" y="10" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </span>
              <span id="email-readonly-note" className="mt-1 block text-xs text-[var(--muted)]">
                Email cannot be changed.
              </span>
            </label>

            <label className="block min-w-0">
              <span className="text-sm font-semibold text-[var(--charcoal)]">
                Bio <span className="font-normal text-[var(--muted)]">(optional)</span>
              </span>
              <textarea
                value={values.bio}
                disabled={saving}
                onChange={(event) => updateValue("bio", event.target.value)}
                maxLength={500}
                rows={4}
                className={`${inputClassName} resize-y`}
                placeholder="Tell people a little about yourself."
              />
              <span className="mt-1 block text-right text-xs text-[var(--muted)]">
                {values.bio.length}/500
              </span>
            </label>
          </div>
        </Card>

        <Card className="min-w-0 p-5 sm:p-7">
          <h2 className="text-lg font-semibold text-[var(--charcoal)]">
            Contact
          </h2>
          <label className="mt-5 block min-w-0">
            <span className="text-sm font-semibold text-[var(--charcoal)]">
              Phone Number <span className="font-normal text-[var(--muted)]">(optional)</span>
            </span>
            <input
              type="tel"
              autoComplete="tel"
              maxLength={20}
              value={values.phone}
              disabled={saving}
              onChange={(event) => updateValue("phone", event.target.value)}
              onBlur={() => setPhoneTouched(true)}
              aria-invalid={Boolean(phoneTouched && phoneError)}
              aria-describedby={phoneTouched && phoneError ? "profile-phone-error" : undefined}
              className={inputClassName}
              placeholder="+880 1XXX-XXXXXX"
            />
            {phoneTouched && phoneError && (
              <span id="profile-phone-error" role="alert" className="mt-1 block text-xs text-red-700 dark:text-red-300">
                {phoneError}
              </span>
            )}
          </label>
        </Card>

        <Card className="min-w-0 p-5 sm:p-7">
          <h2 className="text-lg font-semibold text-[var(--charcoal)]">
            Account
          </h2>
          <dl className="mt-4 grid min-w-0 gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Role
              </dt>
              <dd className="mt-2">
                <Badge className="capitalize">{profile.role}</Badge>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Plan
              </dt>
              <dd className="mt-2 flex flex-wrap items-center gap-2">
                <Badge variant={plan === "pro" ? "warning" : "default"}>
                  {planLabel}
                </Badge>
                {plan !== "pro" && profile.role !== "admin" && (
                  <Link
                    href="/pricing"
                    className="text-sm font-semibold text-[var(--brand-primary)] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                  >
                    Upgrade
                  </Link>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Member since
              </dt>
              <dd className="mt-2 text-sm font-medium text-[var(--charcoal)]">
                {formatMemberDate(profile.createdAt)}
              </dd>
            </div>
          </dl>
        </Card>

        <div className="flex flex-wrap justify-end gap-3 pb-2">
          <Button
            type="button"
            variant="secondary"
            disabled={saving || !dirty}
            onClick={resetForm}
          >
            Reset
          </Button>
          <Button
            type="submit"
            loading={saving}
            disabled={!dirty || hasInvalidChanges || values.bio.length > 500}
          >
            {uploading ? "Uploading…" : saving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </form>
    </section>
  );
}
