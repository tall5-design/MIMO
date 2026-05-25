"use client";

import { useEffect, useState } from "react";
import { Activity } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";

type Stats = {
  totalRaisedUsd: number;
  backers: number;
  campaigns: number;
  activeNow: number;
  asOf: string;
};

function compactUsd(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}K`;
  return `$${n}`;
}

function ago(iso: string) {
  const ms = Date.now() - new Date(iso).getTime();
  const s = Math.max(1, Math.floor(ms / 1000));
  if (s < 60) return `${s}s ago`;
  return `${Math.floor(s / 60)}m ago`;
}

export function LiveStats() {
  const [data, setData] = useState<Stats | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const r = await fetch("/api/ks-stats", { cache: "no-store" });
        const j = (await r.json()) as Stats;
        if (!cancelled) setData(j);
      } catch {
        // noop
      }
    }
    load();
    const poll = setInterval(load, 30_000);
    const re = setInterval(() => setTick((p) => p + 1), 1000);
    return () => {
      cancelled = true;
      clearInterval(poll);
      clearInterval(re);
    };
  }, []);

  void tick;

  return (
    <section className="py-14 md:py-20 border-y border-[var(--color-ink-100)] bg-[var(--color-paper)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75 animate-ping-slow" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
            </span>
            Live · refreshed every 30 seconds
          </span>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight tracking-[-0.025em] text-[var(--color-ink-900)]">
            Right now across our portfolio.
          </h2>
        </FadeIn>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <Card
            label="Total raised"
            value={data ? compactUsd(data.totalRaisedUsd) : "—"}
            sub="lifetime"
          />
          <Card
            label="Backers reached"
            value={data ? data.backers.toLocaleString() : "—"}
            sub="across campaigns"
          />
          <Card
            label="Campaigns operated"
            value={data ? data.campaigns.toString() : "—"}
            sub="since 2016"
          />
          <Card
            label="Live now"
            value={data ? data.activeNow.toString() : "—"}
            sub="campaigns funding"
            highlight
          />
        </div>

        {data ? (
          <div className="mt-4 flex items-center gap-1.5 text-[11px] text-[var(--color-ink-400)] number-display">
            <Activity className="h-3 w-3" />
            Last sync {ago(data.asOf)} · source: MIMO internal feed
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Card({
  label,
  value,
  sub,
  highlight,
}: {
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 md:p-6 transition-colors ${
        highlight
          ? "border-[var(--color-accent)] bg-[var(--color-accent-tint)]"
          : "border-[var(--color-ink-100)] bg-[var(--color-paper)]"
      }`}
    >
      <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-ink-400)]">
        {label}
      </p>
      <motion.p
        key={value}
        initial={{ opacity: 0.3, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className="mt-2 font-display text-3xl md:text-4xl font-semibold number-display tracking-[-0.03em] text-[var(--color-ink-900)]"
      >
        {value}
      </motion.p>
      <p className="mt-1 text-[12px] text-[var(--color-ink-500)]">{sub}</p>
    </div>
  );
}
