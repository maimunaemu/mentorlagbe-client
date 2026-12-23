const subjects = [
  "Mathematics",
  "Physics",
  "Programming",
  "IELTS",
  "Chemistry",
  "Accounting",
  "English",
  "Biology",
];

function SubjectTrack() {
  return (
    <div className="subject-marquee-sequence flex w-max items-center justify-around gap-3 px-3">
      {subjects.map((subject) => (
        <span
          key={subject}
          className="inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-card)] px-4 py-2 text-sm font-semibold text-[var(--charcoal)] shadow-sm"
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500"
          />
          {subject}
        </span>
      ))}
    </div>
  );
}

export function SubjectMarquee() {
  return (
    <div className="subject-marquee overflow-hidden border-b border-[var(--border)] bg-[var(--surface)] py-4">
      <p className="sr-only">
        Subjects to explore: {subjects.join(", ")}.
      </p>
      <div aria-hidden="true" className="subject-marquee-track flex w-max">
        <SubjectTrack />
        <SubjectTrack />
      </div>
    </div>
  );
}
