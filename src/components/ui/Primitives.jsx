export function Container({ children, className = "", as: Element = "div" }) {
  return (
    <Element className={`container-shell min-w-0 ${className}`}>
      {children}
    </Element>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-section-title text-[var(--charcoal)]">{title}</h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Card({
  children,
  className = "",
  as: Element = "article",
  ...props
}) {
  return (
    <Element
      className={`h-full rounded-card border border-[var(--border)] bg-[var(--surface-card)] shadow-sm ${className}`}
      {...props}
    >
      {children}
    </Element>
  );
}

const badgeVariants = {
  default: "bg-[var(--lavender)] text-[var(--brand-plum)]",
  success: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  warning: "bg-[var(--accent-gold-soft)] text-amber-800 dark:text-amber-200",
  danger: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200",
  info: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
};

export function Badge({ children, variant = "default", className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${badgeVariants[variant] || badgeVariants.default} ${className}`}
    >
      {children}
    </span>
  );
}

export function StatCard({ label, value, detail, icon, className = "" }) {
  return (
    <Card className={`flex min-h-36 flex-col p-5 ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-semibold text-[var(--muted)]">{label}</p>
        {icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--lavender)] text-[var(--brand-primary)]">
            {icon}
          </span>
        )}
      </div>
      <p className="mt-4 break-words text-2xl font-bold text-[var(--charcoal)]">
        {value}
      </p>
      {detail && (
        <p className="mt-auto pt-2 text-xs leading-5 text-[var(--muted)]">
          {detail}
        </p>
      )}
    </Card>
  );
}

export function EmptyState({
  title,
  description,
  action,
  icon,
  className = "",
}) {
  return (
    <section
      className={`rounded-panel border border-dashed border-[var(--border)] bg-[var(--surface-card)] px-5 py-10 text-center sm:px-8 ${className}`}
    >
      {icon && (
        <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-[var(--lavender)] text-[var(--brand-primary)]">
          {icon}
        </div>
      )}
      <h2 className="mt-4 text-lg font-semibold text-[var(--charcoal)]">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[var(--muted)]">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </section>
  );
}

export function SkeletonCard({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`h-full animate-pulse overflow-hidden rounded-card border border-[var(--border)] bg-[var(--surface-card)] ${className}`}
    >
      <div className="aspect-[16/9] bg-[var(--lavender)]" />
      <div className="space-y-4 p-5">
        <div className="h-5 w-4/5 rounded bg-[var(--lavender)]" />
        <div className="h-4 w-2/3 rounded bg-[var(--lavender)]" />
        <div className="h-4 w-1/2 rounded bg-[var(--lavender)]" />
        <div className="mt-8 h-10 rounded-xl bg-[var(--lavender)]" />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5, columns = 4 }) {
  return (
    <div role="status" aria-label="Loading table" className="space-y-3">
      {Array.from({ length: rows }, (_, row) => (
        <div
          key={row}
          aria-hidden="true"
          className="grid animate-pulse gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] p-4"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: columns }, (_, column) => (
            <span
              key={column}
              className="h-4 rounded bg-[var(--lavender)]"
            />
          ))}
        </div>
      ))}
    </div>
  );
}
