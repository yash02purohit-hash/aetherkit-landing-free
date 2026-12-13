export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  badge?: string;
  cta: string;
  highlighted?: boolean;
  creditsLabel: string;
  features: string[];
}

export interface ChangelogEntry {
  version: string;
  date: string;
  tag: "Feature" | "Performance" | "Architecture" | "Billing";
  title: string;
  summary: string;
  highlights: string[];
}

export const siteConfig = {
  name: "AetherKit",
  tagline: "Ship production AI SaaS products in a weekend, not a quarter.",
  description:
    "Free open-source Next.js App Router & Tailwind v4 AI SaaS landing template. Upgrade to AetherKit Pro for the full AI Streaming Studio, credit metering, API keys, and Polar/Stripe webhooks.",
  creatorEmail: "hello@aetherkit.dev",
  // Live Vercel demo & Polar.sh checkout links:
  proDemoUrl: "https://aetherkit-pro.vercel.app/dashboard/studio",
  proCheckoutUrl: "https://buy.polar.sh/polar_cl_v5n9aG02mY8p3MHQrz5ST46BoDYTPAkfWqLSJ3Kzh9z",
  announcement: {
    badge: "Free Open-Source Lite",
    text: "Want the full AI Studio, API Keys & Polar Billing Dashboard? Upgrade to Pro ($99)",
    href: "https://buy.polar.sh/polar_cl_v5n9aG02mY8p3MHQrz5ST46BoDYTPAkfWqLSJ3Kzh9z",
  },
  navLinks: [
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Changelog", href: "/changelog" },
  ],
  pricingTiers: [
    {
      id: "starter",
      name: "Starter",
      tagline: "For indie builders validating their first AI micro-SaaS.",
      monthlyPrice: 29,
      annualPrice: 23,
      cta: "Start with Starter",
      creditsLabel: "25,000 monthly credits",
      features: [
        "Streaming AI Workspace + 4 prompt presets",
        "1 team seat & 2 API keys",
        "Usage & token metering dashboard",
        "Dark / light theme tokens & Cmd+K palette",
        "Email support & starter webhook templates",
      ],
    },
    {
      id: "pro",
      name: "Pro Growth",
      tagline: "Everything needed to launch, meter usage, and scale MRR.",
      monthlyPrice: 79,
      annualPrice: 63,
      badge: "Most Popular",
      cta: "Upgrade to Pro",
      highlighted: true,
      creditsLabel: "150,000 monthly credits",
      features: [
        "Unlimited AI workflows & custom system prompts",
        "Up to 10 team seats with role-based access",
        "Polar.sh, Lemon Squeezy & Stripe checkout bridges",
        "Live latency & revenue telemetry charts",
        "Priority Slack/Discord support + SLA",
      ],
    },
    {
      id: "agency",
      name: "Agency / Scale",
      tagline: "Built for studios shipping white-label client AI portals.",
      monthlyPrice: 199,
      annualPrice: 159,
      cta: "Contact / Buy Scale",
      creditsLabel: "1,000,000 monthly credits",
      features: [
        "Unlimited workspaces & client sub-tenants",
        "Custom domain & white-label brand config",
        "Dedicated webhook audit logs & rate-limit rules",
        "SOC2-ready audit export & SSO placeholder hooks",
        "48-hour custom onboarding option",
      ],
    },
  ] satisfies PricingTier[],
  faqs: [
    {
      q: "What is included in this Free Lite edition?",
      a: "You get the complete Next.js 15 marketing landing page, Hero interactive sandbox, Bento grid, Product Tour, Pricing page with monthly/annual toggle, Changelog, Cmd+K Command Palette, and Dark/Light theme tokens under the MIT License.",
    },
    {
      q: "What does AetherKit Pro add?",
      a: "AetherKit Pro adds the full authenticated workspace (/dashboard), AI Streaming Studio (/api/chat with Gemini + Demo fallback), credit metering store, scoped API key management, Polar.sh/Lemon Squeezy HMAC webhook handlers, and setup docs.",
    },
    {
      q: "Can I use the Free Lite edition for client projects?",
      a: "Yes! This Lite repository is MIT-licensed—feel free to customize src/config/site.ts and deploy it for personal or commercial landing pages.",
    },
  ],
  changelog: [
    {
      version: "v2.4.0-lite",
      date: "Dec 2026",
      tag: "Feature",
      title: "Open-Source Next.js 15 + Tailwind v4 Landing Suite",
      summary:
        "Released the MIT-licensed marketing storefront, interactive Hero sandbox, and Cmd+K palette.",
      highlights: [
        "Zero-dependency Hero AI preview sandbox",
        "Single-file rebranding via src/config/site.ts",
        "Dark & Light theme system with zero hydration flicker",
      ],
    },
  ] satisfies ChangelogEntry[],
};
