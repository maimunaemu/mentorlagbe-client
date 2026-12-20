"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useDashboardSession } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge, EmptyState, SectionHeading, SkeletonCard } from "@/components/ui/Primitives";
import { TuitionForm } from "@/components/dashboard/TuitionForm";
import { DashboardAuthenticationError } from "@/lib/dashboard-api";
import { uploadProfileImage } from "@/lib/profile-api";
import {
  deleteTutorTuition,
  getMyTuitions,
  toggleTutorTuitionStatus,
  updateTutorTuition,
} from "@/lib/tutor-tuitions-api";

const approvalVariants = { pending: "warning", approved: "success", rejected: "danger" };
const PAGE_SIZE = 10;
const inputClassName =
  "mt-1.5 block w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] px-3.5 py-3 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/15";

function tuitionId(tuition) {
  return String(tuition.id || tuition._id);
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function toFormValues(tuition) {
  return {
    title: tuition.title || "",
    subject: tuition.subject || "",
    classLevel: tuition.classLevel || "",
    mode: tuition.mode || "Online",
    location: tuition.location || "",
    monthlyFee: tuition.monthlyFee ?? "",
    daysPerWeek: tuition.daysPerWeek ?? "",
    bannerImage: tuition.bannerImage || "",
    description: tuition.description || "",
  };
}

export function TutorMyTuitions() {
  const router = useRouter();
  const { accessToken } = useDashboardSession();
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, totalItems: 0 });
  const [status, setStatus] = useState("loading");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [approvalStatus, setApprovalStatus] = useState("all");
  const [isActive, setIsActive] = useState("all");
  const [page, setPage] = useState(1);
  const [busyId, setBusyId] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const load = useCallback(async () => {
    const payload = await getMyTuitions(accessToken, {
      search,
      approvalStatus,
      isActive: isActive === "all" ? undefined : isActive === "true",
      page,
      limit: PAGE_SIZE,
    });
    setItems(payload.data);
    setPagination(payload.pagination);
  }, [accessToken, approvalStatus, isActive, page, search]);

  useEffect(() => {
    let active = true;
    getMyTuitions(accessToken, {
      search,
      approvalStatus,
      isActive: isActive === "all" ? undefined : isActive === "true",
      page,
      limit: PAGE_SIZE,
    })
      .then((payload) => {
        if (!active) return;
        setItems(payload.data);
        setPagination(payload.pagination);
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
  }, [accessToken, approvalStatus, isActive, page, retryCount, router, search]);

  async function refresh() {
    try {
      await load();
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) router.replace("/sign-in");
    }
  }

  async function handleToggle(tuition) {
    const id = tuitionId(tuition);
    setBusyId(id);
    try {
      const updated = await toggleTutorTuitionStatus(accessToken, id, !tuition.isActive);
      setItems((current) => current.map((item) => (tuitionId(item) === id ? updated : item)));
      toast.success(updated.isActive ? "Tuition is now active." : "Tuition is now closed.");
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      toast.error(error instanceof Error ? error.message : "Status could not be updated.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleEditSubmit(values, bannerFile) {
    const id = tuitionId(editing);
    try {
      const bannerImage = bannerFile
        ? await uploadProfileImage(accessToken, bannerFile)
        : values.bannerImage;
      const initial = toFormValues(editing);
      const changes = {};
      for (const field of Object.keys(values)) {
        const next = field === "bannerImage" ? bannerImage : values[field];
        if (String(next) !== String(initial[field])) changes[field] = next;
      }
      if (Object.keys(changes).length === 0) {
        toast.info("No changes to save.");
        setEditing(null);
        return;
      }
      const wasApproved = editing.approvalStatus === "approved";
      await updateTutorTuition(accessToken, id, changes);
      setEditing(null);
      toast.success(
        wasApproved
          ? "Tuition updated and sent back for admin approval."
          : "Tuition updated.",
      );
      await refresh();
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      toast.error(error instanceof Error ? error.message : "Your tuition could not be updated.");
      throw error;
    }
  }

  async function handleDelete() {
    const id = tuitionId(deleting);
    setBusyId(id);
    try {
      await deleteTutorTuition(accessToken, id);
      setDeleting(null);
      toast.success("Tuition deleted.");
      // Step back a page if the last item of a later page was removed.
      if (items.length === 1 && page > 1) setPage(page - 1);
      else await refresh();
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        router.replace("/sign-in");
        return;
      }
      // Includes the 409 accepted-applications block with its clear message.
      toast.error(error instanceof Error ? error.message : "Your tuition could not be deleted.");
      setDeleting(null);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="min-w-0 space-y-5">
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm sm:p-7">
        <SectionHeading
          eyebrow="Tutor dashboard"
          title="My Tuitions"
          subtitle="Manage your posts: edit details, open or close a listing, or delete it. Editing an approved post sends it back for review."
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href="/dashboard/tutor/post-tuition">Post a tuition</Button>
        </div>
      </header>

      <div className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 shadow-sm sm:grid-cols-3">
        <label className="block min-w-0">
          <span className="text-sm font-semibold text-[var(--charcoal)]">Search</span>
          <input value={searchInput} onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Title, subject, or class…" className={inputClassName} />
        </label>
        <label className="block min-w-0">
          <span className="text-sm font-semibold text-[var(--charcoal)]">Approval status</span>
          <select value={approvalStatus} onChange={(e) => { setApprovalStatus(e.target.value); setPage(1); }} className={inputClassName}>
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </label>
        <label className="block min-w-0">
          <span className="text-sm font-semibold text-[var(--charcoal)]">Active status</span>
          <select value={isActive} onChange={(e) => { setIsActive(e.target.value); setPage(1); }} className={inputClassName}>
            <option value="all">Active and closed</option>
            <option value="true">Active</option>
            <option value="false">Closed</option>
          </select>
        </label>
      </div>

      {status === "loading" && (
        <div className="grid gap-4 lg:grid-cols-2" role="status" aria-label="Loading your tuitions">
          {Array.from({ length: 4 }, (_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 text-sm text-[var(--muted)]">
          <p>Your tuition posts could not be loaded.</p>
          <Button type="button" variant="secondary" className="mt-4"
            onClick={() => { setStatus("loading"); setRetryCount((c) => c + 1); }}>
            Try again
          </Button>
        </div>
      )}

      {status === "ready" && items.length === 0 && (
        <EmptyState
          title="No tuition posts found"
          description="You have not posted a tuition matching these filters yet. Post your first tuition to get started."
          action={<Button href="/dashboard/tutor/post-tuition">Create a tuition post</Button>}
        />
      )}

      {status === "ready" && items.length > 0 && (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            {items.map((tuition) => {
              const id = tuitionId(tuition);
              const busy = busyId === id;
              return (
                <article key={id} className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] shadow-sm">
                  {tuition.bannerImage && (
                    <div aria-hidden="true" className="aspect-[16/7] w-full bg-[var(--lavender)] bg-cover bg-center"
                      style={{ backgroundImage: `url("${tuition.bannerImage}")` }} />
                  )}
                  <div className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="break-words text-base font-semibold text-[var(--charcoal)]">
                          {tuition.title || "Untitled tuition"}
                        </h2>
                        <p className="mt-1 text-sm text-[var(--muted)]">
                          {tuition.subject} · {tuition.classLevel} · {tuition.mode}
                          {tuition.mode === "Offline" && tuition.location ? ` · ${tuition.location}` : ""}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge variant={approvalVariants[tuition.approvalStatus] || "default"} className="capitalize">
                          {tuition.approvalStatus || "Unknown"}
                        </Badge>
                        <Badge variant={tuition.isActive ? "success" : "default"}>
                          {tuition.isActive ? "Active" : "Closed"}
                        </Badge>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-[var(--charcoal)]">
                      ৳{Number(tuition.monthlyFee).toLocaleString("en-BD")}/month · {tuition.daysPerWeek} days/week
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">Submitted {formatDate(tuition.createdAt)}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button type="button" variant="secondary" size="sm" disabled={busy}
                        loading={busy} onClick={() => handleToggle(tuition)}>
                        {tuition.isActive ? "Close" : "Make active"}
                      </Button>
                      <Button type="button" variant="secondary" size="sm" disabled={busy}
                        onClick={() => setEditing(tuition)}>
                        Edit
                      </Button>
                      <Button type="button" variant="ghost" size="sm" disabled={busy}
                        onClick={() => setDeleting(tuition)}>
                        Delete
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <nav aria-label="My tuitions pagination" className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--muted)]">
              Page {pagination.page} of {Math.max(pagination.totalPages, 1)} · {pagination.totalItems} posts
            </p>
            <div className="flex gap-2">
              <Button type="button" variant="secondary" size="sm" disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}>
                Previous
              </Button>
              <Button type="button" variant="secondary" size="sm" disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}>
                Next
              </Button>
            </div>
          </nav>
        </>
      )}

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title="Edit tuition">
        {editing && (
          <TuitionForm
            key={tuitionId(editing)}
            initialValues={toFormValues(editing)}
            submitLabel="Save changes"
            onSubmit={handleEditSubmit}
            onCancel={() => setEditing(null)}
          />
        )}
      </Modal>

      <Modal open={Boolean(deleting)} onClose={() => setDeleting(null)} title="Delete tuition">
        {deleting && (
          <div>
            <p className="text-sm leading-6 text-[var(--muted)]">
              Delete <strong className="text-[var(--charcoal)]">{deleting.title}</strong>? This also removes
              its pending and rejected applications. Posts with accepted applications cannot be deleted —
              close them instead.
            </p>
            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <Button type="button" variant="secondary" disabled={busyId === tuitionId(deleting)}
                onClick={() => setDeleting(null)}>
                Cancel
              </Button>
              <Button type="button" loading={busyId === tuitionId(deleting)} onClick={handleDelete}>
                Delete tuition
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
