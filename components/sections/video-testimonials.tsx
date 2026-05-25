"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

type VideoT = {
  poster: string;
  brand: string;
  product: string;
  scope: string;
  note: string;
};

const ITEMS: VideoT[] = [
  {
    poster: "/gator/image10.png",
    brand: "CZUR",
    product: "Product launch visuals",
    scope: "Hero video + social cuts",
    note: "A public product reference for launch assets, proof visuals, and detail-led content.",
  },
  {
    poster: "/gator/image11.png",
    brand: "Lofree",
    product: "Lifestyle product content",
    scope: "Short-form content system",
    note: "A reference for polished product scenes, social hooks, and visual consistency.",
  },
  {
    poster: "/gator/image9.png",
    brand: "VIZO",
    product: "Founder and product proof",
    scope: "Explainer + paid variants",
    note: "A reference for technical products that need clarity, trust, and channel-specific cuts.",
  },
];

export function VideoTestimonials({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).videoTestimonials;

  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <Quote className="h-3 w-3" />
            {copy.chip}
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-normal text-[var(--color-ink-900)]">
            {copy.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {copy.intro}
          </p>
        </FadeIn>

        <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {ITEMS.map((it) => (
            <StaggerItem key={it.brand}>
              <article className="group block w-full text-left rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] overflow-hidden">
                <div className="relative aspect-video bg-[var(--color-paper-soft)] overflow-hidden">
                  <Image
                    src={it.poster}
                    alt={it.brand}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)]">
                      <Quote className="h-5 w-5" />
                    </span>
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-ink-400)]">
                    {it.brand} · {it.product}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[var(--color-ink-900)]">
                    {it.scope}
                  </p>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-500)] line-clamp-2">
                    {it.note}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
