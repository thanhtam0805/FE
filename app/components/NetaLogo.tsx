type NetaLogoProps = {
  variant?: "light" | "dark";
  subtitle?: string;
  size?: "md" | "lg";
};

export function NetaLogo({
  variant = "light",
  subtitle = "Personalized Wellness Platform",
  size = "md",
}: NetaLogoProps) {
  const headingColor =
    variant === "dark" ? "text-white" : "text-[var(--color-ink)]";
  const subtitleColor =
    variant === "dark" ? "text-white/70" : "text-[var(--color-muted)]";

  return (
    <div className="flex items-center gap-3">
      <LeafMark variant={variant} size={size} />
      <div className="leading-tight">
        <p
          className={`text-base font-semibold uppercase tracking-[0.3em] ${headingColor}`}
        >
          Neta
        </p>
        {subtitle ? (
          <p className={`text-sm ${subtitleColor}`}>{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}

function LeafMark({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "md" | "lg";
}) {
  const sizeClass = size === "lg" ? "h-14 w-14" : "h-11 w-11";
  const bgClass =
    variant === "dark" ? "bg-white/10 ring-white/20" : "bg-white ring-white/70";
  const colorClass = "text-[var(--color-primary)]";

  return (
    <span
      className={`inline-flex ${sizeClass} items-center justify-center rounded-[20px] ${bgClass} ${colorClass} shadow-sm ring-1`}
      aria-hidden
    >
      <LeafIcon />
    </span>
  );
}

function LeafIcon() {
  return (
    <svg
      className="h-3/4 w-3/4"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M28 5c-7.6 0-14.6 4.7-17.4 11.7C7.1 22 8.7 27.8 13 30c4.4 2.2 10.2-.2 13.3-5.4C28.9 19.3 29.8 12.8 28 5z"
        fill="currentColor"
      />
      <path
        d="M11 23c4.4-3.1 8.6-7.3 12.4-12.4"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
