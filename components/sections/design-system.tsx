"use client";

import Image from "next/image";
import { Camera, Film, LayoutGrid, Type } from "lucide-react";
import { FadeIn, Stagger, StaggerItem, motion } from "@/components/motion";

const STAGES = [
  {
    icon: LayoutGrid,
    title: "Page architecture",
    body: "Hero hook, problem framing, demo, social proof, tiers, FAQ, founder note. Order matters — we move sections based on real heatmap data from past launches.",
  },
  {
    icon: Camera,
    title: "Studio photography",
    body: "Hero shots, lifestyle, in-context, scale references. Five lighting setups per product. Shot in our Hong Kong studio or our partner studios in Shenzhen.",
  },
  {
    icon: Film,
    title: "Hero film + b-roll",
    body: "60–90 second hero film built to back-pay across ads, the campaign page, and post-launch D2C. Plus 10–20 short b-roll clips for paid social.",
  },
  {
    icon: Type,
    title: "Copy that converts",
    body: "Award-winning copy team (literally — 2022 IGG Best Copywriting). Headlines tested against three variants in cheap pre-launch ads before the page goes live.",
  },
];

const SAMPLES = [
  { src: "/gator/image10.png", alt: "CZUR ET Max campaign page" },
  { src: "/gator/image14.png", alt: "CZUR Core campaign page" },
  { src: "/gator/image39.png", alt: "StarryHub projector campaign page" },
  { src: "/gator/image33.png", alt: "Fancy Pro webcam campaign page" },
];

export function DesignSystem() {
  return (
    <section className="py-20 md:py-28 bg-[var(--color-ink-900)] text-[var(--color-paper)] overflow-hidden">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)] font-medium">
            How we design
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
            Every campaign page is engineered, not decorated.
          </h2>
          <p className="mt-4 text-[var(--color-ink-200)] text-base md:text-lg">
            A Kickstarter page is a 6-minute funnel. We design every section for the next click, not the eye candy.
          </p>
        </FadeIn>

        <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {STAGES.map((s) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.title}>
                <div className="h-full rounded-3xl bg-white/5 ring-1 ring-white/10 p-6 hover:bg-white/[0.08] transition-colors">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[var(--color-accent)] text-[var(--color-ink-900)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-200)] leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <FadeIn className="mt-16 md:mt-20" delay={2}>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-200)] font-semibold">
            Real campaign pages we built
          </p>
          <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {SAMPLES.map((s, i) => (
              <motion.a
                key={s.src}
                href="#work"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                whileHover={{ y: -4 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10 bg-white/5"
              >
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl pointer-events-none" />
              </motion.a>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
