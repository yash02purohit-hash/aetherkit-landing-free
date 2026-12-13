"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const TAGS = ["All", "Feature", "Billing", "Architecture"] as const;

export default function ChangelogPage() {
  const [filter, setFilter] = useState<(typeof TAGS)[number]>("All");

  const entries =
    filter === "All"
      ? siteConfig.changelog
      : siteConfig.changelog.filter((c) => c.tag === filter);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          Changelog
        </h1>
        <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
          Recent releases, architectural upgrades, and billing integrations shipped in {siteConfig.name}.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition",
                filter === tag
                  ? "border-indigo-500 bg-indigo-600 text-white"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-400"
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-8">
          {entries.map((entry) => (
            <article
              key={entry.version}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                  {entry.version}
                </span>
                <span className="rounded-md border border-zinc-200 px-2 py-0.5 text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                  {entry.tag}
                </span>
                <span className="text-xs text-zinc-500">{entry.date}</span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-zinc-900 dark:text-white">
                {entry.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {entry.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-zinc-200 pt-4 text-sm text-zinc-700 dark:border-white/10 dark:text-zinc-300">
                {entry.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
