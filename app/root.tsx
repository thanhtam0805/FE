import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import "./app.css";

type LayoutProps = {
  children: ReactNode;
};

export default function App() {
  return <Outlet />;
}

export function Layout({ children }: LayoutProps) {
  return (
    <html lang="vi">
      <head>
        <meta charSet="utf-8" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
