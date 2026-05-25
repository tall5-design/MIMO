"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRightLeft, Check } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";
import { CAMPAIGNS, slugFor } from "@/lib/campaigns";
import { cn } from "@/lib/utils";

type Row = {
  label: string;
  key: "category" | "amount" | "backers" | "platform";
};

// Curated subset of headline campaigns the user can pick to compare
const COMPARE_POOL = [
  {
    name: "CZUR ET Max",
    category: "Photo",
    amount: "$1,129,386",
    backers: 2042,
    platform: "Kickstarter",
    image: "/gator/image10.png",
  },
  {
    name: "Lofree Flow 2",
    category: "Tech",
    amount: "$1,036,106",
    backers: 7288,
    platform: "Kickstarter",
    image: "/gator/image11.png",
  },
  {
    name: "VIZO Z1 Pro",
    category: "Wearable",
    amount: "$662,609",
    backers: 2017,
    platform: "Indiegogo",
    image: "/gator/image9.png",
  },
  {
    name: "Aura Mate Pro",
    category: "Photo",
    amount: "$675,448",
    backers: 2820,
    platform: "Indiegogo",
    image: "/gator/image22.png",
  },
  {
    name: "Funxim",
    category: "Tech",
    amount: "$522,327",
    backers: 12581,
    platform: "Indiegogo",
    image: "/gator/image25.png",
  },
  {
    name: "Fancy Pro",
    category: "Photo",
    amount: "$372,872",
    backers: 2053,
    platform: "Indiegogo",
    image: "/gator/image33.png",
  },
];

const ROWS: Row[] = [
  { label: "Category", key: "category" },
  { label: "Funds raised", key: "amount" },
  { label: "Backers", key: "backers" },
  { label: "Platform", key: "platform" },
];

export function Compare() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);

  const left = COMPARE_POOL[a];
  const right = COMPARE_POOL[b];

  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper-warm)] border-y border-[var(--color-ink-100)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <ArrowRightLeft className="h-3 w-3" />
            Compare campaigns
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-[-0.025em] text-[var(--color-ink-900)]">
            See two of our wins side by side.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            Different category, different price, different backer demographics — same end-to-end MIMO operating system.
          </p>
        </FadeIn>

        <div className="mt-12 md:mt-16 grid grid-cols-2 gap-3 md:gap-6">
          <Selector
            label="Campaign A"
            value={a}
            onChange={setA}
            disabled={b}
            items={COMPARE_POOL}
          />
          <Selector
            label="Campaign B"
            value={b}
            onChange={setB}
            disabled={a}
            items={COMPARE_POOL}
          />
        </div>

        <div className="mt-6 rounded-3xl border border-[var(--color-ink-100)] bg-[var(--color-paper)] overflow-hidden">
          <div className="grid grid-cols-2">
            <CampaignCard side="left" c={left} />
            <CampaignCard side="right" c={right} />
          </div>

          <div className="border-t border-[var(--color-ink-100)] divide-y divide-[var(--color-ink-100)]">
            {ROWS.map((row) => (
              <motion.div
                key={row.key}
                initial={false}
                className="grid grid-cols-3 items-center px-5 md:px-6"
              >
                <p className="py-4 text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-ink-400)]">
                  {row.label}
                </p>
                <CompareCell value={left[row.key]} />
                <CompareCell value={right[row.key]} />
              </motion.div>
            ))}
          </div>

          <div className="px-5 md:px-6 py-5 border-t border-[var(--color-ink-100)] bg-[var(--color-paper-warm)] flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
            <p className="text-[13px] text-[var(--color-ink-500)]">
              <Check className="inline h-4 w-4 mr-1 text-[var(--color-accent)]" />
              Both campaigns operated end-to-end by the same MIMO team.
            </p>
            <div className="flex gap-2">
              <a
                href={`/en/work/${slugFor(left.name)}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-4 h-10 text-[13px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
              >
                {left.name} case study
              </a>
              <a
                href={`/en/work/${slugFor(right.name)}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-4 h-10 text-[13px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
              >
                {right.name} case study
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Selector({
  label,
  value,
  onChange,
  disabled,
  items,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  disabled: number;
  items: typeof COMPARE_POOL;
}) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-ink-400)] mb-2">
        {label}
      </p>
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-11 rounded-full bg-[var(--color-paper)] border border-[var(--color-ink-200)] px-4 text-[14px] font-medium text-[var(--color-ink-900)] hover:border-[var(--color-ink-900)] cursor-pointer"
      >
        {items.map((c, i) => (
          <option key={c.name} value={i} disabled={i === disabled}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}

function CampaignCard({
  side,
  c,
}: {
  side: "left" | "right";
  c: (typeof COMPARE_POOL)[number];
}) {
  return (
    <motion.div
      key={c.name}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={cn(
        "p-5 md:p-6",
        side === "left"
          ? "border-r border-[var(--color-ink-100)]"
          : "",
      )}
    >
      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[var(--color-paper-soft)] mb-4">
        <Image
          src={c.image}
          alt={c.name}
          fill
          sizes="(min-width: 768px) 25vw, 50vw"
          className="object-cover"
        />
      </div>
      <p className="font-display text-base md:text-lg font-semibold text-[var(--color-ink-900)]">
        {c.name}
      </p>
    </motion.div>
  );
}

function CompareCell({ value }: { value: string | number }) {
  return (
    <motion.p
      key={String(value)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="py-4 px-2 font-display text-[15px] md:text-base font-semibold text-[var(--color-ink-900)] number-display"
    >
      {typeof value === "number" ? value.toLocaleString() : value}
    </motion.p>
  );
}

void CAMPAIGNS;
