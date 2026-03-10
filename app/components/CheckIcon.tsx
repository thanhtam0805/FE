export function CheckIcon({ contrast }: { contrast?: boolean }) {
  return (
    <svg
      className={`h-5 w-5 ${contrast ? "text-white" : "text-[var(--color-primary)]"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
