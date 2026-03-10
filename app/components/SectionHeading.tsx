type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[var(--color-muted)]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)]">
        {title}
      </h2>
      <p className="mt-3 text-[var(--color-muted)]">{description}</p>
    </div>
  );
}
