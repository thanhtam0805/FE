import { AppStoreBadge, type StoreLink } from "~/components/AppStoreBadge";

type HeroStat = {
  value: string;
  label: string;
};

type HeroSectionProps = {
  storeBadges: StoreLink[];
  heroStats: HeroStat[];
};

export function HeroSection({ storeBadges, heroStats }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="hero-splash relative overflow-hidden scroll-mt-32"
    >
      <LeafOrnament />
      <div className="relative mx-auto max-w-6xl px-6 pb-28 pt-36 lg:pb-32 lg:pt-44">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,1fr)]">
          <div className="space-y-10">
            <HeroBadge />
            <div className="space-y-8">
              <h1 className="text-4xl font-semibold leading-tight text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
                Transform Your Health with Neta
              </h1>
              <p className="text-lg leading-relaxed text-[var(--color-muted)]">
                AI-powered meal plans, board-certified nutritionists, and
                calming dashboards help you eat well, move daily, and feel
                incredible.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                className="rounded-full bg-gradient-to-r from-[var(--color-primary)] via-emerald-500 to-[var(--color-leaf)] px-8 py-4 text-sm font-semibold text-white shadow-[0_25px_65px_rgba(15,61,46,0.22)] transition hover:-translate-y-0.5"
                href="#pricing"
              >
                Get started free
              </a>
              <a
                className="rounded-full border border-[var(--color-primary)]/70 bg-white/70 px-8 py-4 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-white"
                href="#download"
              >
                Download app
              </a>
            </div>
            <div className="flex flex-wrap gap-4">
              {storeBadges.map((store) => (
                <AppStoreBadge key={store.label} {...store} />
              ))}
            </div>
            <div className="grid gap-4 pt-4 text-sm text-[var(--color-muted)] sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[28px] border border-white/50 bg-white/80 p-5 shadow-soft"
                >
                  <p className="text-3xl font-semibold text-[var(--color-primary)]">
                    {stat.value}
                  </p>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <HeroDevice />
        </div>
      </div>
    </section>
  );
}

function HeroBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)] shadow-soft">
      <IconSpark />
      Wellness intelligence
    </span>
  );
}

function HeroDevice() {
  return (
    <div className="relative isolate flex items-center justify-center">
      <div className="absolute inset-0 -z-10 rounded-[50%] bg-gradient-to-br from-[var(--color-leaf)]/35 via-white/40 to-[var(--color-primary)]/25 blur-3xl" />
      <div className="relative w-full max-w-[420px] rounded-[48px] border border-white/60 bg-white/95 p-6 shadow-2xl shadow-emerald-300/40">
        <div className="mx-auto mb-6 h-2 w-20 rounded-full bg-[var(--color-outline)]/80" />
        <HeroNourishCard />
        <div className="mt-6 rounded-[28px] border border-[var(--color-outline)]/80 bg-white/80 p-4">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-muted)]">
            Upcoming rituals
            <span className="rounded-full bg-[var(--color-foam)] px-3 py-1 text-[var(--color-primary)]">
              Today
            </span>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-[var(--color-muted)]">
            <li className="flex items-center justify-between">
              <span>16:00 · Breathwork reset</span>
              <span className="text-[var(--color-primary)]">Reminder 30m</span>
            </li>
            <li className="flex items-center justify-between">
              <span>Thu đặt lab check</span>
              <span className="text-[var(--color-primary)]">Upload</span>
            </li>
          </ul>
        </div>
      </div>
      <HeroRecoveryCard />
      <HeroCoachCard />
    </div>
  );
}

function HeroNourishCard() {
  return (
    <div className="rounded-[32px] border border-[var(--color-outline)]/60 bg-white/85 p-5 shadow-soft">
      <div className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-muted)]">
        Daily nourishment
      </div>
      <div className="mt-4 text-4xl font-semibold text-[var(--color-primary)]">
        1,720 kcal
      </div>
      <p className="mt-2 text-sm text-[var(--color-muted)]">
        Protein{" "}
        <span className="font-semibold text-[var(--color-ink)]">92g</span> ·
        Carb
        <span className="font-semibold text-[var(--color-ink)]"> 164g</span> ·
        Fat
        <span className="font-semibold text-[var(--color-ink)]"> 48g</span>
      </p>
      <div className="mt-6 space-y-4">
        <div className="rounded-2xl bg-[var(--color-foam)]/70 p-4 text-sm">
          <p className="text-[var(--color-muted)]">Fiber focus</p>
          <p className="text-base font-semibold text-[var(--color-primary)]">
            Add roasted veggies tonight
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold text-[var(--color-muted)]">
          {[
            { label: "Protein", value: "92g" },
            { label: "Carb", value: "164g" },
            { label: "Fat", value: "48g" },
          ].map((macro) => (
            <div
              key={macro.label}
              className="rounded-2xl border border-[var(--color-outline)]/70 bg-white/90 p-3"
            >
              <p className="text-xl text-[var(--color-primary)]">
                {macro.value}
              </p>
              <p>{macro.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroRecoveryCard() {
  return (
    <div className="pointer-events-none absolute -right-6 top-6 w-[210px] rounded-[28px] border border-white/70 bg-white/95 p-5 shadow-xl shadow-emerald-300/30">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--color-muted)]">
        Recovery pulse
      </p>
      <p className="mt-3 text-4xl font-semibold text-[var(--color-primary)]">
        87
      </p>
      <p className="text-xs text-[var(--color-muted)]">+12% this week</p>
      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span>Macros</span>
          <span className="font-semibold text-[var(--color-primary)]">92%</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Sleep</span>
          <span className="font-semibold text-[var(--color-primary)]">
            7h 40m
          </span>
        </div>
      </div>
    </div>
  );
}

function HeroCoachCard() {
  return (
    <div className="pointer-events-none absolute -left-4 bottom-0 w-[240px] rounded-[32px] border border-white/60 bg-white/95 p-5 shadow-xl shadow-emerald-300/30">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path
              d="M12 12c2.5 0 4-1.5 4-4s-1.5-4-4-4-4 1.5-4 4 1.5 4 4 4zm-6 8c0-2.2 3-4 6-4s6 1.8 6 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div>
          <p className="text-sm font-semibold text-[var(--color-ink)]">
            Coach Vy Tran
          </p>
          <p className="text-xs text-[var(--color-muted)]">Replies in 12m</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-[var(--color-muted)]">
        “Adding roasted veggies tonight keeps fiber high and cravings low.”
      </p>
      <button className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[var(--color-primary)]/10 px-4 py-2 text-xs font-semibold text-[var(--color-primary)]">
        Send a voice note
      </button>
    </div>
  );
}

function LeafOrnament() {
  return (
    <>
      <div
        className="organic-blob absolute -right-24 top-16 h-80 w-80"
        aria-hidden
      />
      <div
        className="organic-blob absolute -left-20 bottom-0 h-72 w-72"
        aria-hidden
      />
      <div className="leaf-orbit" aria-hidden />
    </>
  );
}

function IconSpark() {
  return (
    <svg
      className="h-3 w-3"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2l2.1 5.5L20 10l-5.1 2.5L12 18l-2.1-5.5L5 10l5.1-2.5L12 2z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
