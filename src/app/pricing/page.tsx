import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PricingSection } from "@/components/pricing-section";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent SaaS plans, credit tiers, and comparison matrix.",
};

const COMPARISON = [
  { feature: "AI Streaming Studio", starter: true, pro: true, agency: true },
  { feature: "Monthly / Annual Billing Toggle", starter: true, pro: true, agency: true },
  { feature: "Polar.sh & Lemon Squeezy Webhooks", starter: false, pro: true, agency: true },
  { feature: "Multi-Workspace Sub-Tenants", starter: false, pro: false, agency: true },
  { feature: "Team Role-Based Access (RBAC)", starter: false, pro: true, agency: true },
  { feature: "White-Label Custom Domains", starter: false, pro: false, agency: true },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PricingSection />

        <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-zinc-900 dark:text-white">
            Plan comparison
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-900/60">
                <tr>
                  <th className="px-6 py-4 font-semibold">Capability</th>
                  <th className="px-4 py-4 text-center font-semibold">Starter</th>
                  <th className="px-4 py-4 text-center font-semibold text-indigo-600 dark:text-indigo-400">
                    Pro
                  </th>
                  <th className="px-4 py-4 text-center font-semibold">Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-white/10">
                {COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 text-zinc-700 dark:text-zinc-300">{row.feature}</td>
                    {[row.starter, row.pro, row.agency].map((val, i) => (
                      <td key={i} className="px-4 py-4 text-center">
                        {val ? (
                          <Check className="mx-auto h-4 w-4 text-emerald-500" />
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-zinc-400" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
