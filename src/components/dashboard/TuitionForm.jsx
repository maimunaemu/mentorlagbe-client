"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const maximumImageSize = 5 * 1024 * 1024;
const inputClassName =
  "mt-1.5 block w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] px-3.5 py-3 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15";

export const emptyTuitionValues = {
  title: "",
  subject: "",
  classLevel: "",
  mode: "Online",
  location: "",
  monthlyFee: "",
  daysPerWeek: "",
  bannerImage: "",
  description: "",
};

function validate(values) {
  if (values.title.trim().length < 3 || values.title.trim().length > 160)
    return "Title must be between 3 and 160 characters.";
  if (!values.subject.trim()) return "Subject is required.";
  if (!values.classLevel.trim()) return "Class level is required.";
  if (values.mode !== "Online" && values.mode !== "Offline")
    return 'Mode must be "Online" or "Offline".';
  if (values.mode === "Offline" && !values.location.trim())
    return "Location is required for Offline tuition.";
  const fee = Number(values.monthlyFee);
  if (!Number.isFinite(fee) || fee <= 0) return "Monthly fee must be a number greater than 0.";
  const days = Number(values.daysPerWeek);
  if (!Number.isInteger(days) || days < 1 || days > 7)
    return "Days per week must be an integer from 1 to 7.";
  if (!values.description.trim()) return "Description is required.";
  const banner = values.bannerImage.trim();
  if (banner) {
    try {
      if (new URL(banner).protocol !== "https:") return "Banner image URL must use https.";
    } catch {
      return "Banner image must be a valid https URL.";
    }
  }
  return "";
}

export function TuitionForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues);
  const [bannerFile, setBannerFile] = useState(null);
  const [localPreview, setLocalPreview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const preview = localPreview || values.bannerImage;
  const uploading = submitting && Boolean(bannerFile);

  function update(field, value) {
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
    setBannerFile(file);
    setLocalPreview(URL.createObjectURL(file));
  }

  function removeBanner() {
    setBannerFile(null);
    setLocalPreview("");
    update("bannerImage", "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const error = validate(values);
    if (error) {
      toast.error(error);
      return;
    }
    const payload = {
      title: values.title.trim(),
      subject: values.subject.trim(),
      classLevel: values.classLevel.trim(),
      mode: values.mode,
      location: values.location.trim(),
      monthlyFee: Number(values.monthlyFee),
      daysPerWeek: Number(values.daysPerWeek),
      bannerImage: bannerFile ? values.bannerImage.trim() : values.bannerImage.trim(),
      description: values.description.trim(),
    };
    setSubmitting(true);
    try {
      await onSubmit(payload, bannerFile);
    } finally {
      setSubmitting(false);
    }
  }

  const labelClass = "text-sm font-semibold text-[var(--charcoal)]";

  return (
    <form onSubmit={handleSubmit} className="min-w-0 space-y-5">
      <div>
        <span className={labelClass}>Banner image</span>
        <div
          role="img"
          aria-label={preview ? "Banner preview" : "No banner image"}
          className="mt-2 aspect-[16/7] w-full rounded-2xl border border-[var(--border)] bg-[var(--lavender)] bg-cover bg-center"
          style={preview ? { backgroundImage: `url("${preview}")` } : undefined}
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          disabled={submitting}
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Choose a banner image"
        />
        <div className="mt-3 flex flex-wrap gap-3">
          <Button
            type="button"
            variant="secondary"
            disabled={submitting}
            onClick={() => fileInputRef.current?.click()}
          >
            Upload banner
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={submitting || (!preview && !bannerFile)}
            onClick={removeBanner}
          >
            Remove banner
          </Button>
        </div>
        {uploading && (
          <p role="status" className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--brand-primary)]">
            <span className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
            Uploading banner…
          </p>
        )}
        <label className="mt-4 block">
          <span className={labelClass}>
            Or banner image URL <span className="font-normal text-[var(--muted)]">(optional, https)</span>
          </span>
          <input
            type="url"
            value={values.bannerImage}
            disabled={submitting || Boolean(bannerFile)}
            onChange={(event) => update("bannerImage", event.target.value)}
            placeholder="https://example.com/banner.jpg"
            className={inputClassName}
          />
        </label>
      </div>

      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
        <label className="block min-w-0">
          <span className={labelClass}>Title *</span>
          <input required maxLength={160} value={values.title} disabled={submitting}
            onChange={(e) => update("title", e.target.value)} className={inputClassName}
            placeholder="e.g. Algebra tutoring for Class 8" />
        </label>
        <label className="block min-w-0">
          <span className={labelClass}>Subject *</span>
          <input required maxLength={100} value={values.subject} disabled={submitting}
            onChange={(e) => update("subject", e.target.value)} className={inputClassName}
            placeholder="e.g. Mathematics" />
        </label>
        <label className="block min-w-0">
          <span className={labelClass}>Class level *</span>
          <input required maxLength={80} value={values.classLevel} disabled={submitting}
            onChange={(e) => update("classLevel", e.target.value)} className={inputClassName}
            placeholder="e.g. Class 8" />
        </label>
        <label className="block min-w-0">
          <span className={labelClass}>Mode *</span>
          <select value={values.mode} disabled={submitting}
            onChange={(e) => update("mode", e.target.value)} className={inputClassName}>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </select>
        </label>
        <label className="block min-w-0">
          <span className={labelClass}>
            Location {values.mode === "Offline" ? "*" : <span className="font-normal text-[var(--muted)]">(optional)</span>}
          </span>
          <input maxLength={250} value={values.location} disabled={submitting}
            onChange={(e) => update("location", e.target.value)} className={inputClassName}
            placeholder="e.g. Mirpur, Dhaka" />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block min-w-0">
            <span className={labelClass}>Monthly fee (৳) *</span>
            <input required type="number" min="1" step="any" value={values.monthlyFee} disabled={submitting}
              onChange={(e) => update("monthlyFee", e.target.value)} className={inputClassName} placeholder="5000" />
          </label>
          <label className="block min-w-0">
            <span className={labelClass}>Days/week *</span>
            <input required type="number" min="1" max="7" step="1" value={values.daysPerWeek} disabled={submitting}
              onChange={(e) => update("daysPerWeek", e.target.value)} className={inputClassName} placeholder="3" />
          </label>
        </div>
      </div>

      <label className="block min-w-0">
        <span className={labelClass}>Description *</span>
        <textarea required maxLength={10000} rows={5} value={values.description} disabled={submitting}
          onChange={(e) => update("description", e.target.value)} className={`${inputClassName} resize-y`}
          placeholder="Describe the tuition, schedule, and what students will learn." />
      </label>

      <div className="flex flex-wrap justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="secondary" disabled={submitting} onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={submitting}>
          {uploading ? "Uploading…" : submitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
