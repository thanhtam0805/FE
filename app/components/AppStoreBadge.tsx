import type { ReactNode } from "react";

export type StoreLink = {
  label: string;
  caption: string;
  href: string;
  icon: ReactNode;
};

export function AppStoreBadge({ label, caption, href, icon }: StoreLink) {
  return (
    <a className="app-store-badge" href={href} target="_blank" rel="noreferrer">
      <span className="app-store-badge__icon">{icon}</span>
      <span>
        <span className="app-store-badge__caption">{caption}</span>
        <span className="app-store-badge__label">{label}</span>
      </span>
    </a>
  );
}
