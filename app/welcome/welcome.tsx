import { useEffect, useState, type ReactNode } from "react";
import { AppStoreBadge, type StoreLink } from "~/components/AppStoreBadge";
import { CheckIcon } from "~/components/CheckIcon";
import { IconBadge } from "~/components/IconBadge";
import { NetaLogo } from "~/components/NetaLogo";
import { SectionHeading } from "~/components/SectionHeading";
import { HeroSection } from "./components/HeroSection";

type FeatureCard = {
  title: string;
  description: string;
  icon: ReactNode;
  tag: string;
};

type HowItWorksStep = {
  title: string;
  summary: string;
  detail: string;
  pill: string;
};

type Expert = {
  name: string;
  focus: string;
  credential: string;
  languages: string;
  image: string;
};

type Plan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
  badge: string;
  cta: string;
};

type Testimonial = {
  quote: string;
  author: string;
  role: string;
  result: string;
  avatar: string;
};

const heroStats = [
  { value: "92%", label: "feel more energized" },
  { value: "180K", label: "meals analyzed" },
  { value: "4.9/5", label: "coach satisfaction" },
];

const featureCards: FeatureCard[] = [
  {
    title: "Personalized Plans",
    description:
      "Board-certified nutritionists craft AI-backed plans tailored to your biometrics, culture, and schedule.",
    icon: <IconPlan />,
    tag: "Human + AI",
  },
  {
    title: "Meal & Workout Tracking",
    description:
      "Log meals, macros, hydration, and workouts in seconds with smart camera scanning and voice.",
    icon: <IconClipboard />,
    tag: "Tracking",
  },
  {
    title: "Chat & Video Consults",
    description:
      "Message or hop on HD calls with your dedicated nutritionist, with responses in under 2 hours.",
    icon: <IconChat />,
    tag: "Support",
  },
  {
    title: "Bio-Sync & Reminders",
    description:
      "Connect Apple Health, Google Fit, Oura, or Garmin for automatic vitals and habit nudges.",
    icon: <IconPulse />,
    tag: "Integrations",
  },
];

const howItWorksSteps: HowItWorksStep[] = [
  {
    title: "Sign up & define goals",
    summary: "Create your profile in 3 minutes",
    detail:
      "Choose outcomes like fat loss, hormone balance, or marathon prep. Upload labs or wearable data to unlock deeper coaching.",
    pill: "Step 01",
  },
  {
    title: "Match with a nutrition expert",
    summary: "Handpicked registered dietitians",
    detail:
      "Neta pairs you with bilingual specialists based on dietary style, health conditions, and preferred coaching format.",
    pill: "Step 02",
  },
  {
    title: "Receive plan & track daily",
    summary: "Glassmorphic wellness console",
    detail:
      "Review adaptive meal plans, workout blocks, and mindful rituals. Track progress with organic charts and playful streaks.",
    pill: "Step 03",
  },
];

const nutritionists: Expert[] = [
  {
    name: "Dr. Lan Anh Nguyen",
    focus: "Metabolic Health & Women’s Wellness",
    credential: "PhD, RDN, IFNCP",
    languages: "EN · VI",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Coach Mateo Alvarez",
    focus: "Performance Nutrition & Strength",
    credential: "MS, CSCS",
    languages: "EN · ES",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Thao Vy Tran",
    focus: "Mindful Eating & Gut Health",
    credential: "MS, NBC-HWC",
    languages: "EN · VI",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "Neta helped me rebuild my energy after burnout. The plan adapts every week based on my HRV and cravings.",
    author: "Hannah Lee",
    role: "Product Lead",
    result: "-6kg · Hormone balance",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "I love the glass dashboard—macros, sleep, and stress in one calm view. My coach replies within minutes.",
    author: "River Chen",
    role: "Marathoner",
    result: "Personal best · 3:18",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "As a founder, I needed flexible plans. Neta syncs with my Garmin and nudges me to hydrate between meetings.",
    author: "Kim Ngo",
    role: "Startup Founder",
    result: "+18% energy score",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
];

const planOptions: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    description: "Track meals, workouts, and hydration with AI logging.",
    features: [
      "Daily wellness console",
      "Smart meal capture",
      "Wearable & calendar sync",
    ],
    badge: "Free trial",
    cta: "Explore the app",
  },
  {
    name: "Complete",
    price: "$39/mo",
    description:
      "Personalized meal plans, 1:1 chat with registered nutritionists, and proactive nudges.",
    features: [
      "Everything in Starter",
      "Weekly updated plans",
      "Unlimited chat + voice notes",
      "Monthly video consultation",
    ],
    highlight: true,
    badge: "Most loved",
    cta: "Start Complete",
  },
  {
    name: "Premium",
    price: "$89/mo",
    description:
      "Executive wellness concierge with lab analysis, advanced testing, and bi-weekly coaching calls.",
    features: [
      "Everything in Complete",
      "Lab interpretation & PDF reports",
      "Bi-weekly HD sessions",
      "Dedicated care team + Slack",
    ],
    badge: "Elite",
    cta: "Talk to a specialist",
  },
];

const headerLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Experts", href: "#experts" },
  { label: "Pricing", href: "#pricing" },
  { label: "Download", href: "#download" },
];

const footerLinks = [
  { label: "Product", href: "#features" },
  { label: "Method", href: "#how" },
  { label: "Experts", href: "#experts" },
  { label: "Pricing", href: "#pricing" },
  { label: "Support", href: "mailto:hello@neta.health" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
];

const storeBadges: StoreLink[] = [
  {
    label: "App Store",
    caption: "Download on the",
    href: "https://www.apple.com/app-store/",
    icon: <AppleIcon />,
  },
  {
    label: "Google Play",
    caption: "GET IT ON",
    href: "https://play.google.com/",
    icon: <PlayIcon />,
  },
];

export function Welcome() {
  return (
    <div className="bg-[var(--color-surface)] text-[var(--color-ink)]">
      <PrimaryHeader />
      <HeroSection heroStats={heroStats} storeBadges={storeBadges} />
      <FeatureSection />
      <HowItWorksSection />
      <ExpertsSection />
      <TestimonialsSection />
      <PlansSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}

function PrimaryHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-6">
        <div
          className={`pointer-events-auto mt-6 flex items-center gap-6 rounded-full border border-white/60 px-6 py-3 text-sm font-semibold transition-all duration-500 ${isScrolled ? "bg-white/90 shadow-xl backdrop-blur" : "bg-white/60"}`}
        >
          <NetaLogo variant="light" subtitle="Personalized Wellness" />
          <nav className="hidden flex-1 items-center gap-6 md:flex">
            {headerLinks.map((link) => (
              <a
                key={link.label}
                className="text-[var(--color-muted)] transition hover:text-[var(--color-primary)]"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            className="ml-auto hidden rounded-full border border-[var(--color-primary)] px-5 py-2 text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-white md:inline-flex"
            href="#pricing"
          >
            View plans
          </a>
          <a
            className="hidden rounded-full bg-[var(--color-primary)] px-5 py-2 text-white transition hover:-translate-y-0.5 lg:inline-flex"
            href="#download"
          >
            Download
          </a>
          <button className="md:hidden" aria-label="Open menu" type="button">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              fill="none"
            >
              <path d="M5 7h14M5 12h14M5 17h14" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

function FeatureSection() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Neta"
          title="Designed for 2026 wellness habits"
          description="Soft gradients, organic shapes, and glass cards keep data calm while highlighting what matters."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featureCards.map((feature) => (
            <article
              key={feature.title}
              className="glass-card flex flex-col gap-4 rounded-[28px] border border-[var(--border-subtle)]/70 bg-white/80 p-6 transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <IconBadge>{feature.icon}</IconBadge>
                <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[var(--color-muted)]">
                  {feature.tag}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-[var(--color-ink)]">
                {feature.title}
              </h3>
              <p className="text-sm text-[var(--color-muted)]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section id="how" className="bg-[var(--color-surface)] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="How it works"
          title="A simple ritual in three steps"
          description="From onboarding to habit streaks, every touchpoint feels intentional, organic, and tailored."
        />
        <ol className="mt-12 grid gap-8 lg:grid-cols-3">
          {howItWorksSteps.map((step, index) => (
            <li
              key={step.title}
              className="glass-card relative rounded-[32px] border border-[var(--border-subtle)] bg-white/80 p-6"
            >
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-muted)]">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                  0{index + 1}
                </span>
                <span>{step.pill}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-[var(--color-ink)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-[var(--color-primary)]">
                {step.summary}
              </p>
              <p className="mt-3 text-sm text-[var(--color-muted)]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ExpertsSection() {
  return (
    <section id="experts" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Nutritionist collective"
          title="200+ certified experts, one calming platform"
          description="Meet bilingual, culturally aware dietitians, trainers, and health coaches available across time zones."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {nutritionists.map((expert) => (
            <article
              key={expert.name}
              className="rounded-[32px] border border-[var(--border-subtle)] bg-white shadow-[var(--shadow-soft)]"
            >
              <img
                src={expert.image}
                alt={expert.name}
                className="h-64 w-full rounded-t-[32px] object-cover"
                loading="lazy"
              />
              <div className="space-y-3 p-6">
                <p className="text-sm uppercase tracking-[0.4em] text-[var(--color-muted)]">
                  {expert.credential}
                </p>
                <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                  {expert.name}
                </h3>
                <p className="text-sm text-[var(--color-primary)]">
                  {expert.focus}
                </p>
                <p className="text-sm text-[var(--color-muted)]">
                  {expert.languages}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="stories" className="bg-[var(--color-surface)] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Community"
          title="Fresh energy, real stories"
          description="Users love the intentional UI, soft textures, and human experts behind every notification."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <article className="rounded-[32px] bg-gradient-to-br from-emerald-600 via-emerald-500 to-emerald-700 p-8 text-white shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-4 text-sm uppercase tracking-[0.3em] text-white/80">
              <QuoteSpark />
              Loved globally
            </div>
            <p className="mt-6 text-3xl font-semibold">
              "Personalized nutrition finally feels calm, beautiful, and smart."
            </p>
            <p className="mt-4 text-white/80">
              4.9/5 average rating · 37 countries · 24/7 care team
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-3xl bg-white/10 p-4">
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className="text-sm text-white/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </article>
          <div className="space-y-6">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.author}
                className="rounded-[28px] border border-[var(--border-subtle)] bg-white/90 p-6 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="h-14 w-14 rounded-2xl object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-base font-semibold text-[var(--color-ink)]">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-[var(--color-muted)]">
                      {testimonial.role} · {testimonial.result}
                    </p>
                  </div>
                </div>
                <blockquote className="mt-4 text-[var(--color-muted)]">
                  “{testimonial.quote}”
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlansSection() {
  return (
    <section id="pricing" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Choose the plan that keeps you consistent"
          description="Cancel anytime. Switch plans as your goals evolve."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {planOptions.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-[32px] border p-8 transition hover:-translate-y-1 hover:shadow-2xl ${plan.highlight ? "border-transparent bg-gradient-to-br from-emerald-600 to-emerald-500 text-white" : "border-[var(--border-subtle)] bg-white"}`}
            >
              <div className="flex items-center justify-between text-sm">
                <p className="font-semibold uppercase tracking-[0.3em]">
                  {plan.name}
                </p>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${plan.highlight ? "bg-white/20" : "bg-[var(--surface)] text-[var(--color-primary)]"}`}
                >
                  {plan.badge}
                </span>
              </div>
              <p className="mt-4 text-3xl font-semibold">{plan.price}</p>
              <p
                className={`mt-2 text-sm ${plan.highlight ? "text-white/80" : "text-[var(--color-muted)]"}`}
              >
                {plan.description}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckIcon contrast={plan.highlight} />
                    <span
                      className={
                        plan.highlight
                          ? "text-white"
                          : "text-[var(--color-muted)]"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                className={`mt-8 inline-flex w-full items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold transition ${plan.highlight ? "border-white/70 bg-white/10 text-white hover:bg-white/20" : "border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"}`}
                href="#download"
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-[32px] border border-dashed border-[var(--border-subtle)] bg-[var(--surface)] p-6 text-sm text-[var(--color-muted)]">
          Need team-wide coaching? Email{" "}
          <a
            className="text-[var(--color-primary)]"
            href="mailto:hello@neta.health"
          >
            hello@neta.health
          </a>{" "}
          for corporate programs.
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section id="download" className="mx-auto max-w-6xl px-6 pb-24">
      <div className="hero-gradient relative overflow-hidden rounded-[36px] border border-[var(--border-subtle)] px-10 py-14 text-center shadow-[var(--shadow-soft)]">
        <div className="absolute inset-0 bg-white/30" aria-hidden />
        <div className="relative space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-muted)]">
            Ready when you are
          </p>
          <h2 className="text-3xl font-semibold text-[var(--color-ink)]">
            Download Neta and feel the difference within 30 days
          </h2>
          <p className="mx-auto max-w-2xl text-[var(--color-muted)]">
            Calm notifications, nature-inspired UI, and hybrid coaching make
            every habit feel effortless.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {storeBadges.map((store) => (
              <AppStoreBadge key={`cta-${store.label}`} {...store} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_auto_auto]">
          <div className="space-y-4">
            <NetaLogo variant="dark" subtitle="Health & Nutrition Studio" />
            <p className="text-sm text-white/70">
              Ultra-modern wellness companion with AI, expert nutritionists, and
              organic visuals inspired by nature.
            </p>
            <div className="flex flex-wrap gap-3">
              {storeBadges.map((store) => (
                <AppStoreBadge key={`footer-${store.label}`} {...store} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em]">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a className="hover:text-white" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em]">
              Connect
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="hover:text-white"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Neta Health. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function IconPlan() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <path d="M6 3h12l3 6-9 12-9-12 3-6z" />
      <path d="M12 9v6" strokeLinecap="round" />
      <path d="M9 12h6" strokeLinecap="round" />
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <rect x="5" y="4" width="14" height="16" rx="3" />
      <path d="M9 2h6v4H9z" />
      <path d="M9 12h6M9 16h4" strokeLinecap="round" />
    </svg>
  );
}

function IconChat() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <path d="M7 17l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H7z" />
      <path d="M8 9h8M8 13h5" strokeLinecap="round" />
    </svg>
  );
}

function IconPulse() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <path
        d="M3 12h4l2-4 3 8 2-4h7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 5.5a4 4 0 011 7.7" strokeLinecap="round" />
    </svg>
  );
}

function QuoteSpark() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <path d="M7 4C4.2 4 2 6.2 2 9c0 3 2.4 5 5 5v4c4 0 6-3.8 6-7 0-3.3-2.1-7-6-7z" />
      <path d="M15 4c-2.8 0-5 2.2-5 5 0 3 2.4 5 5 5v4c4 0 6-3.8 6-7 0-3.3-2.1-7-6-7z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M16.365 1.43c0 1.14-.473 2.24-1.24 3.03-.84.86-2.22 1.53-3.35 1.43-.15-1.08.34-2.24 1.16-3.08.84-.86 2.3-1.49 3.43-1.38z" />
      <path d="M20.54 17.07c-.6 1.37-.9 1.96-1.7 3.16-1.1 1.69-2.64 3.78-4.54 3.8-1.69.02-2.13-1.12-4.44-1.1-2.31.01-2.8 1.12-4.5 1.09-1.9-.03-3.36-1.92-4.46-3.6-3.07-4.71-3.4-10.24-1.5-13.17 1.34-2.08 3.46-3.3 5.46-3.3 2.05 0 3.34 1.12 5.03 1.12 1.65 0 2.6-1.12 5.04-1.12 1.76 0 3.62.96 4.96 2.62-4.37 2.4-3.66 8.59.65 10.3z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M3 2.5l14.5 9.5L3 21.5V2.5z" />
      <path d="M19.5 4.8l1.5 1.4-4 4 4 4-1.5 1.4-5.5-5.4 5.5-5.4z" />
    </svg>
  );
}
