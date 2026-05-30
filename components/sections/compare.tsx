"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRightLeft, Check } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

type Row = {
  label: string;
  key: "category" | "output" | "use" | "channel";
};

const COMPARE_POOL = [
  {
    name: "Kickstarter Launch Kit",
    category: "Kickstarter",
    output: "Campaign film + paid social cuts",
    use: "Campaign page, ads, sales deck",
    channel: "Kickstarter + social",
    image: "/gator/image10.png",
  },
  {
    name: "Pre-Launch List Build",
    category: "Pre-launch",
    output: "Hook tests + teaser cuts",
    use: "Email list, ads, waitlist",
    channel: "Landing page + paid social",
    image: "/gator/image11.png",
  },
  {
    name: "Founder Story",
    category: "Founder",
    output: "Founder-led clips + proof scenes",
    use: "Trust, education, backer confidence",
    channel: "Kickstarter + updates",
    image: "/gator/image9.png",
  },
  {
    name: "Product Proof Set",
    category: "Proof",
    output: "Use-case scenes + feature modules",
    use: "Answer objections and explain value",
    channel: "Social + ads",
    image: "/gator/image22.png",
  },
  {
    name: "Campaign Page Copy",
    category: "Page assets",
    output: "Headlines + section copy",
    use: "Clarify offer, rewards, proof",
    channel: "Kickstarter page",
    image: "/gator/image25.png",
  },
  {
    name: "Bilingual Launch Set",
    category: "Bilingual",
    output: "EN + CN copy and social cuts",
    use: "Cross-market campaign consistency",
    channel: "Kickstarter + social",
    image: "/gator/image33.png",
  },
];

const ROWS: Row[] = [
  { label: "Category", key: "category" },
  { label: "Core output", key: "output" },
  { label: "Primary use", key: "use" },
  { label: "Best channel", key: "channel" },
];

const CATEGORY_LABELS: Record<Locale, Record<string, string>> = {
  en: {
    Kickstarter: "Kickstarter",
    "Pre-launch": "Pre-launch",
    Founder: "Founder",
    Proof: "Proof",
    "Page assets": "Page assets",
    Bilingual: "Bilingual",
  },
  zh: {
    Kickstarter: "Kickstarter",
    "Pre-launch": "预热",
    Founder: "创始人",
    Proof: "证明素材",
    "Page assets": "页面素材",
    Bilingual: "双语",
  },
};

export function Compare({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).compare;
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
            {copy.chip}
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-normal text-[var(--color-ink-900)]">
            {copy.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {copy.intro}
          </p>
        </FadeIn>

        <div className="mt-12 md:mt-16 grid grid-cols-2 gap-3 md:gap-6">
          <Selector
            label={copy.selectors[0]}
            value={a}
            onChange={setA}
            disabled={b}
            items={COMPARE_POOL}
          />
          <Selector
            label={copy.selectors[1]}
            value={b}
            onChange={setB}
            disabled={a}
            items={COMPARE_POOL}
          />
        </div>

        <div className="mt-6 rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] overflow-hidden">
          <div className="grid grid-cols-2">
            <CampaignCard side="left" c={left} />
            <CampaignCard side="right" c={right} />
          </div>

          <div className="border-t border-[var(--color-ink-100)] divide-y divide-[var(--color-ink-100)]">
            {ROWS.map((row, i) => (
              <motion.div
                key={row.key}
                initial={false}
                className="grid grid-cols-3 items-center px-3 sm:px-5 md:px-6"
              >
                <p className="min-w-0 py-4 pr-1 text-[10px] sm:text-[11px] uppercase tracking-normal tracking-normal font-semibold text-[var(--color-ink-500)]">
                  {copy.rows[i]}
                </p>
                <CompareCell value={row.key === "category" ? CATEGORY_LABELS[locale][String(left[row.key])] : left[row.key]} />
                <CompareCell value={row.key === "category" ? CATEGORY_LABELS[locale][String(right[row.key])] : right[row.key]} />
              </motion.div>
            ))}
          </div>

          <div className="px-5 md:px-6 py-5 border-t border-[var(--color-ink-100)] bg-[var(--color-paper-warm)] flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
            <p className="text-[13px] text-[var(--color-ink-500)]">
              <Check className="inline h-4 w-4 mr-1 text-[var(--color-accent)]" />
              {copy.note}
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <a
                href={`/${locale}/contact`}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-4 text-[13px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
              >
                {left.name} {copy.caseStudy}
              </a>
              <a
                href={`/${locale}/contact`}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-4 text-[13px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
              >
                {right.name} {copy.caseStudy}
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
      <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)] mb-2">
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
      className="min-w-0 break-words py-4 px-1 sm:px-2 font-display text-[13px] sm:text-[15px] md:text-base font-semibold text-[var(--color-ink-900)] number-display tracking-normal"
    >
      {typeof value === "number" ? value.toLocaleString() : value}
    </motion.p>
  );
}
