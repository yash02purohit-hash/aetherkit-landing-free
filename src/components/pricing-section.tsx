"use client";

import React, { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn, formatCurrency } from "@/lib/utils";

export function PricingSection() {
  const [annual, setAnnual] = useState(true);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  const handleSelectPlan = (tierId: string, tierName: string) => {
    setCheckoutNotice(
      `Selected ${tierName} (${annual ? "Annual" : "Monthly"}). Connect your checkout URL in src/config/site.ts or get AetherKit Pro for pre-wired Polar.sh / Stripe endpoints.`
    );
    void tierId;
  };

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          Transparent Usage & Licensing
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          Pricing engineered to convert SaaS buyers
        </h2>
        <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
          Includes interactive annual savings toggle, credit allowances, and Polar.sh / Lemon Squeezy checkout wiring.
        </p>

        <div className="mt-8 inline-flex items-center rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-white/10 dark:bg-zinc-900">
          <button
            onClick={() => setAnnual(false)}
            className={cn(
              "rounded-lg px-4 py-1.5 text-sm font-medium transition",
              !annual
                ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white"
                : "text-zinc-600 dark:text-zinc-400"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={cn(
              "flex items-center gap-2 rounded-lg px-4 py-1.5 text-sm font-medium transition",
              annual
                ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white"
                : "text-zinc-600 dark:text-zinc-400"
            )}
          >
            <span>Annual</span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {checkoutNotice && (
        <div className="mx-auto mt-6 max-w-xl rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-3 text-center text-sm text-indigo-700 dark:text-indigo-200">
          {checkoutNotice}
        </div>
      )}

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {siteConfig.pricingTiers.map((tier) => {
          const price = annual ? tier.annualPrice : tier.monthlyPrice;
          return (
            <div
              key={tier.id}
              className={cn(
                "relative flex flex-col justify-between rounded-2xl border p-8 transition",
                tier.highlighted
                  ? "border-indigo-500 bg-white shadow-xl shadow-indigo-500/10 dark:border-indigo-500/70 dark:bg-zinc-900/90"
                  : "border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950"
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{tier.name}</h3>
                  {tier.badge && (
                    <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                      {tier.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{tier.tagline}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-mono text-4xl font-bold tracking-tight tabular-nums text-zinc-900 dark:text-white">
                    {formatCurrency(price)}
                  </span>
                  <span className="text-sm text-zinc-500">/ month</span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                  {tier.creditsLabel}
                </p>

                <ul className="mt-6 space-y-3 border-t border-zinc-200 pt-6 text-sm dark:border-white/10">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-zinc-700 dark:text-zinc-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSelectPlan(tier.id, tier.name)}
                className={cn(
                  "mt-8 w-full rounded-xl px-4 py-3 text-sm font-semibold transition",
                  tier.highlighted
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/25 hover:bg-indigo-500"
                    : "border border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                )}
              >
                {tier.cta}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
