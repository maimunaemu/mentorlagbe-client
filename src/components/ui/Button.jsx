import Link from "next/link";

const variants = {
  primary:
    "bg-[var(--brand-primary)] text-white shadow-brand hover:bg-[var(--brand-primary-dark)]",
  secondary:
    "border border-[var(--border)] bg-[var(--surface-card)] text-[var(--charcoal)] hover:border-[var(--brand-lilac)] hover:bg-[var(--lavender)]",
  ghost: "text-[var(--charcoal)] hover:bg-[var(--lavender)]",
};

const sizes = {
  sm: "h-button-sm px-4 text-button",
  md: "h-button-md px-5 text-button",
  lg: "h-button-lg px-6 text-button-lg",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  loading = false,
  ...props
}) {
  const { disabled = false, ...buttonProps } = props;
  const classes =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-200 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 " +
    `${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={`${classes} disabled:cursor-not-allowed disabled:opacity-55`}
      disabled={loading || disabled}
      aria-busy={loading || undefined}
      {...buttonProps}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current"
        />
      )}
      {children}
    </button>
  );
}
