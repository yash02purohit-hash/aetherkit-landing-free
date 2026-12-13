import Link from "next/link";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-base font-bold">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Production Next.js AI SaaS starter kit engineered for fast launches, clean credit
              metering, and global Merchant-of-Record monetization.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link href="/#features" className="hover:text-zinc-950 dark:hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link href={siteConfig.proDemoUrl} target="_blank" rel="noreferrer" className="hover:text-zinc-950 dark:hover:text-white">
                  Pro Live Studio Demo
                </Link>
              </li>
              <li>
                <Link href={siteConfig.proCheckoutUrl} target="_blank" rel="noreferrer" className="hover:text-zinc-950 dark:hover:text-white">
                  Upgrade to AetherKit Pro
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-zinc-950 dark:hover:text-white">
                  Pricing & Licensing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Developers
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link href="/changelog" className="hover:text-zinc-950 dark:hover:text-white">
                  Changelog
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-zinc-950 dark:hover:text-white">
                  Pricing UI
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link href="/pricing#custom-setup" className="hover:text-zinc-950 dark:hover:text-white">
                  48h Custom Setup
                </Link>
              </li>
              <li>
                <a href={`mailto:${siteConfig.creatorEmail}`} className="hover:text-zinc-950 dark:hover:text-white">
                  {siteConfig.creatorEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 text-xs text-zinc-500 dark:border-white/10 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Built with Next.js & Tailwind CSS.</p>
          <p className="font-mono">Press ⌘K anywhere for quick navigation</p>
        </div>
      </div>
    </footer>
  );
}
