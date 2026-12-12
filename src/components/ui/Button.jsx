import Link from "next/link";

const variants = {
  primary:
    "bg-[var(--brand-primary)] text-white shadow-[0_10px_24px_rgba(109,40,217,0.18)] hover:bg-[var(--brand-primary-dark)]",
  secondary:
    "border border-[var(--border)] bg-white text-[var(--charcoal)] hover:border-[var(--brand-lilac)] hover:bg-[var(--lavender)]",
  ghost: "text-[var(--charcoal)] hover:bg-[var(--lavender)]",
};

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-6 text-base",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const classes =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 " +
    `${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
