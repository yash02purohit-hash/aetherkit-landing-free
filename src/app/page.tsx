import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  ChevronDown,
  CreditCard,
  Globe,
  KeyRound,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSandbox, ProductTour } from "@/components/hero-interactive";
import { PricingSection } from "@/components/pricing-section";
import { siteConfig } from "@/config/site";

const BENTO_FEATURES = [
  {
    icon: Bot,
    title: "AI Streaming Studio",
    description:
      "Multi-preset prompt interface with real-time token streaming, conversation persistence, and instant Demo Mode fallback.",
    span: "md:col-span-2",
  },
  {
    icon: CreditCard,
    title: "Polar & Stripe Ready",
    description:
      "Merchant-of-Record checkout stubs and HMAC webhook handlers for hassle-free global VAT & tax compliance.",
    span: "md:col-span-1",
  },
  {
    icon: BarChart3,
    title: "Credit & Usage Telemetry",
    description:
      "Interactive SVG analytics charts, MRR cards, and automatic per-request credit deduction.",
    span: "md:col-span-1",
  },
  {
    icon: KeyRound,
    title: "Scoped API Keys & RBAC",
    description:
      "Generate, mask, copy, and revoke workspace API keys alongside team member role management.",
    span: "md:col-span-2",
  },
  {
    icon: Layers,
    title: "Single-File Rebranding",
    description:
      "Update brand copy, pricing tiers, navigation, and changelog from src/config/site.ts in under 5 minutes.",
    span: "md:col-span-1",
  },
  {
    icon: ShieldCheck,
    title: "Cmd+K & Accessible Tokens",
    description:
      "Keyboard-first command palette, zero-flicker dark/light themes, and reduced-motion friendly CSS.",
    span: "md:col-span-1",
  },
  {
    icon: Globe,
    title: "Complete Multi-Page SEO",
    description:
      "Includes Landing, Pricing, Docs, Changelog, Login, Signup, and full Workspace routes out of the box.",
    span: "md:col-span-1",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-zinc-200 dark:border-white/10">
          <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Next.js App Router • TypeScript • Tailwind v4
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
                  Launch your AI SaaS without rebuilding the plumbing.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                  {siteConfig.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href={siteConfig.proCheckoutUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-500"
                  >
                    Get AetherKit Pro (Full Stack)
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="#features"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
                  >
                    Explore Free Features
                  </Link>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-6 border-t border-zinc-200 pt-6 dark:border-white/10">
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-zinc-900 dark:text-white">
                      12+
                    </p>
                    <p className="text-xs text-zinc-500">Production Routes</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-zinc-900 dark:text-white">
                      0 keys
                    </p>
                    <p className="text-xs text-zinc-500">Needed for Live Demo</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-zinc-900 dark:text-white">
                      ~40h
                    </p>
                    <p className="text-xs text-zinc-500">Engineering Saved</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroSandbox />
              </div>
            </div>
          </div>
        </section>

        {/* Bento Features */}
        <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Everything required to go from repository to recurring revenue
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Designed to pass strict buyer scrutiny—clean typography, real interactive state, and modular API route handlers.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {BENTO_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-indigo-500/40 dark:border-white/10 dark:bg-zinc-950 ${feat.span}`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Product Tour */}
        <div className="border-y border-zinc-200 bg-zinc-50/70 dark:border-white/10 dark:bg-zinc-900/30">
          <ProductTour />
        </div>

        {/* Pricing */}
        <PricingSection />

        {/* Productized Customization Service Banner */}
        <section id="custom-setup" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-600/10 via-transparent to-emerald-500/10 p-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                <Wrench className="h-3.5 w-3.5" /> Done-For-You Launch Service
              </span>
              <h3 className="mt-2 text-2xl font-bold text-zinc-900 dark:text-white">
                Need this customized, rebranded, and deployed in 48 hours?
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Hire us for a fixed-price setup sprint: custom brand tokens, copywriting integration, Polar/Stripe checkout wiring, and production Vercel deployment.
              </p>
            </div>
            <a
              href={`mailto:${siteConfig.creatorEmail}?subject=AetherKit%2048h%20Custom%20Setup`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Book 48h Setup Sprint <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Frequently asked questions
          </h2>
          <div className="mt-10 space-y-4">
            {siteConfig.faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/10 dark:bg-zinc-950"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-zinc-900 dark:text-white">
                  <span>{item.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
