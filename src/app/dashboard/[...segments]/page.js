const sectionTitles = {
  "profile": "Update Profile",
  "student/my-applications": "My Applications",
  "tutor/post-tuition": "Post a Tuition",
  "tutor/my-tuitions": "My Tuitions",
  "tutor/applicants": "Applicants",
  "admin/users": "User Management",
  "admin/tuitions": "Manage Tuitions",
  "admin/transactions": "Transactions",
};

export default async function DashboardSectionPage({ params }) {
  const { segments = [] } = await params;
  const sectionKey = segments.join("/");
  const title =
    sectionTitles[sectionKey] ||
    segments.at(-1)?.replaceAll("-", " ").replace(/\b\w/g, (letter) =>
      letter.toUpperCase(),
    ) ||
    "Dashboard Section";

  return (
    <section className="rounded-panel border border-[var(--border)] bg-white px-5 py-10 text-center sm:px-8 sm:py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
        Dashboard
      </p>
      <h1 className="mt-3 text-xl font-semibold text-[var(--charcoal)]">
        {title}
      </h1>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[var(--muted)]">
        This section is reserved for a later implementation phase. No account
        or tuition changes are available here yet.
      </p>
    </section>
  );
}
