import type { ReactNode } from "react";

export function IconBadge({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--color-primary)] shadow-sm">
      {children}
    </div>
  );
}
