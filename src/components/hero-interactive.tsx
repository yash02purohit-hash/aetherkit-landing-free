"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  Code2,
  Cpu,
  CreditCard,
  KeyRound,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const HERO_PRESETS = [
  {
    id: "schema",
    label: "SQL + RLS Schema",
    prompt: "Generate a multi-tenant workspace credit ledger table with row-level security.",
    response: `-- Multi-tenant credit ledger (Postgres / Supabase)
create table public.credit_ledger (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id),
  delta integer not null,
  reason text not null check (reason in ('grant', 'usage', 'topup')),
  created_at timestamptz not null default now()
);

alter table public.credit_ledger enable row level security;`,
  },
  {
    id: "pricing",
    label: "SaaS Copy Audit",
    prompt: "Rewrite our Pro tier headline to highlight time-to-launch ROI for founders.",
    response: `Pro Growth — Ship in 48 hours instead of 6 weeks.
• Pre-wired auth, usage credits & MoR global tax checkout
• Streaming Gemini/OpenAI route handlers with demo fallback
• 95+ Lighthouse baseline out of the box`,
  },
  {
    id: "webhook",
    label: "Polar Webhook",
    prompt: "Verify incoming Polar.sh subscription webhook and top up 150,000 credits.",
    response: `POST /api/webhooks/polar -> 200 OK (18ms)
✓ Signature verified (HMAC-SHA256)
✓ Event: subscription.active (tier: pro_annual)
✓ Provisioned +150,000 credits to workspace_01J9X`,
  },
];

const TOUR_TABS = [
  {
    id: "studio",
    title: "AI Streaming Studio",
    subtitle: "Token-by-token responses, prompt presets, and automatic credit deduction.",
    icon: Sparkles,
    metrics: [
      { label: "First Token", value: "140ms" },
      { label: "Fallback Mode", value: "Zero-Key Demo" },
      { label: "History", value: "Persisted" },
    ],
    codeTitle: "src/app/api/chat/route.ts",
    codeSnippet: `export async function POST(req: Request) {
  const { prompt, preset, model } = await req.json();
  // Uses GEMINI_API_KEY when set, or streams realistic Demo Mode
  if (process.env.GEMINI_API_KEY) {
    return streamGeminiResponse({ prompt, preset, model });
  }
  return streamDemoResponse({ prompt, preset, model });
}`,
  },
  {
    id: "billing",
    title: "Credit & MoR Billing",
    subtitle: "Ready-to-connect Polar.sh, Lemon Squeezy, and Stripe webhook endpoints.",
    icon: CreditCard,
    metrics: [
      { label: "Tax Compliance", value: "MoR Automated" },
      { label: "Plans", value: "Monthly / Annual" },
      { label: "Credits", value: "Usage Metered" },
    ],
    codeTitle: "src/app/api/webhooks/polar/route.ts",
    codeSnippet: `export async function POST(req: Request) {
  const signature = req.headers.get("webhook-signature");
  const valid = verifyHmacSignature(await req.text(), signature);
  if (!valid) return Response.json({ error: "Invalid" }, { status: 401 });
  // Provision credits or update workspace tier here
  return Response.json({ received: true });
}`,
  },
  {
    id: "keys",
    title: "API Keys & Teams",
    subtitle: "Instant scoped key generation, revocation controls, and role-based member invites.",
    icon: KeyRound,
    metrics: [
      { label: "Key Format", value: "ak_live_***" },
      { label: "RBAC Roles", value: "Owner / Admin / Dev" },
      { label: "Audit Trail", value: "Built-in" },
    ],
    codeTitle: "src/config/site.ts",
    codeSnippet: `export const siteConfig = {
  name: "AetherKit",
  pricingTiers: [/* Starter, Pro Growth, Agency */],
  // Edit one config file to rebrand the entire storefront & dashboard
};`,
  },
];

export function HeroSandbox() {
  const [selectedId, setSelectedId] = useState(HERO_PRESETS[0].id);
  const [running, setRunning] = useState(false);

  const active = HERO_PRESETS.find((p) => p.id === selectedId) ?? HERO_PRESETS[0];

  const triggerPreview = (id: string) => {
    setSelectedId(id);
    setRunning(true);
    setTimeout(() => setRunning(false), 260);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-indigo-500/10 dark:border-white/10 dark:bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-white/10 dark:bg-zinc-900/70">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-mono text-xs text-zinc-500">aetherkit.studio — live preview</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-subtle" />
          Demo Mode Active
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {HERO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => triggerPreview(preset.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition",
                selectedId === preset.id
                  ? "border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                  : "border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/5"
              )}
            >
              <Play className="h-3 w-3" />
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-white/10 dark:bg-zinc-900/60">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">Prompt</p>
          <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">{active.prompt}</p>
        </div>

        <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-100 dark:border-white/10">
          <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-indigo-400" />
              Output Stream
            </span>
            <span>{running ? "Streaming..." : "Completed • 18 credits"}</span>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap text-emerald-300/95">
            {active.response}
          </pre>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
          <span>Try full multi-turn streaming in the Pro workspace</span>
          <Link
            href={siteConfig.proDemoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            Open Pro Demo <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ProductTour() {
  const [activeTab, setActiveTab] = useState(TOUR_TABS[0].id);
  const current = TOUR_TABS.find((t) => t.id === activeTab) ?? TOUR_TABS[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
          <Code2 className="h-3.5 w-3.5 text-indigo-500" />
          Clean, Inspectable Architecture
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          Built for real founders, not static screenshots
        </h2>
        <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
          Every module is typed, decoupled, and ready to connect to your database, auth, and billing provider.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          {TOUR_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "rounded-2xl border p-5 text-left transition",
                  isActive
                    ? "border-indigo-500 bg-indigo-500/5 shadow-sm dark:border-indigo-500/70 dark:bg-indigo-500/10"
                    : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-950 dark:hover:border-white/20"
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg",
                      isActive
                        ? "bg-indigo-600 text-white"
                        : "bg-zinc-100 text-zinc-700 dark:bg-white/10 dark:text-zinc-300"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{tab.title}</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {tab.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950 lg:col-span-7">
          <div className="grid grid-cols-3 gap-3">
            {current.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-white/10 dark:bg-zinc-900/60"
              >
                <p className="text-xs text-zinc-500">{m.label}</p>
                <p className="mt-1 font-mono text-sm font-semibold text-zinc-900 dark:text-white">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 dark:border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-zinc-400">
              <span className="font-mono">{current.codeTitle}</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <Check className="h-3.5 w-3.5" /> Strict TypeScript
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
              {current.codeSnippet}
            </pre>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs dark:border-white/10 dark:bg-zinc-900/60">
            <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-indigo-500" /> App Router RSC
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> HMAC Verified
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-amber-500" /> Live Telemetry
              </span>
            </div>
            <Link
              href={siteConfig.proDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Inspect Pro Dashboard <Zap className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
