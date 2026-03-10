import { useCallback } from "react";
import PageMeta from "../../dashboard/components/common/PageMeta";
export default function CoachLogin() {
  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
    },
    [],
  );

  const title = "Neta Coach Portal | Đăng nhập";
  const description =
    "Cổng đăng nhập bảo mật dành cho coach và chuyên gia dinh dưỡng của Neta Health.";

  return (
    <>
      <PageMeta
        title={title}
        description={description}
        openGraph={{ title, description, type: "website" }}
      />
      <main className="min-h-screen bg-surface px-4 py-12 text-ink">
        <div className="mx-auto flex max-w-md flex-col items-center gap-6 text-center">
          <a href="/">
            <CoachLogo />
          </a>
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-muted">
              Coach Portal
            </p>
            <h1 className="text-3xl font-semibold">Đăng nhập chuyên gia</h1>
            <p className="text-sm text-muted">
              Sử dụng email được cấp quyền để truy cập bảng điều khiển khách
              hàng.
            </p>
          </div>
          <form
            className="w-full space-y-6 rounded-[28px] border border-outline bg-white/90 p-8 text-left shadow-soft"
            onSubmit={handleSubmit}
          >
            <label className="block text-sm font-medium text-muted">
              Email công việc
              <input
                className="mt-2 w-full rounded-2xl border border-outline bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                type="email"
                name="email"
                placeholder="coach@clinic.com"
                autoComplete="username"
                required
              />
            </label>

            <label className="block text-sm font-medium text-muted">
              Mật khẩu
              <input
                className="mt-2 w-full rounded-2xl border border-outline bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                type="password"
                name="password"
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="remember"
                  className="h-4 w-4 rounded border-outline text-primary focus:ring-primary/40"
                />
                Giữ phiên đăng nhập
              </label>
              <a className="font-semibold text-primary" href="#">
                Quên mật khẩu?
              </a>
            </div>

            <button
              className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-300/40 transition hover:-translate-y-0.5 hover:bg-primary-strong"
              type="submit"
            >
              Đăng nhập
            </button>
          </form>
          <p className="text-xs text-muted">
            Cần hỗ trợ? Liên hệ support@neta.health.
          </p>
        </div>
      </main>
    </>
  );
}

function CoachLogo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="brand-glyph relative inline-flex h-14 w-14 items-center justify-center rounded-[32px] bg-gradient-to-br from-primary via-emerald-500 to-leaf text-white shadow-lg shadow-emerald-300/40 ring-1 ring-white/70">
        <span className="relative z-10 font-semibold text-xl tracking-[0.3em]">
          N
        </span>
        <span className="brand-glyph__orb absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-white/80" />
        <span className="absolute inset-[9px]">
          <svg
            className="h-full w-full text-white/80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
          >
            <path d="M12 3c-3.6 2.6-5.6 6-5.6 9.4 0 3.7 2.1 7.1 5.6 9.6 3.5-2.5 5.6-5.9 5.6-9.6C17.6 9 15.6 5.6 12 3z" />
            <path d="M12 3v18" strokeLinecap="round" />
            <path d="M9 12h6" strokeLinecap="round" />
          </svg>
        </span>
      </span>
      <div className="text-center leading-tight">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-muted">
          Neta Health
        </p>
        <p className="text-xs text-muted">Coach Access</p>
      </div>
    </div>
  );
}
