"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Counter, FadeIn, Stagger, StaggerItem, motion } from "@/components/motion";
import { RotatingWord } from "@/components/rotating-word";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ROTATING = [
  "consumer electronics",
  "geek hardware",
  "photography gear",
  "outdoor & EDC",
  "wearables",
  "audio products",
];

const HERO_CARDS = [
  {
    title: "CZUR ET Max",
    tag: "Book Scanner",
    amount: "$1,129,386",
    backers: "2,042 backers",
    image: "/gator/image10.png",
  },
  {
    title: "Lofree Flow 2",
    tag: "Mechanical Keyboard",
    amount: "$1,036,106",
    backers: "7,288 backers",
    image: "/gator/image11.png",
  },
  {
    title: "VIZO Z1 Pro",
    tag: "AR Glasses",
    amount: "$662,609",
    backers: "2,017 backers",
    image: "/gator/image9.png",
  },
];

export function Hero({ dict: _dict }: { dict: Dictionary }) {
  return (
    <section className="relative bg-[var(--color-paper)] border-b border-[var(--color-ink-100)] overflow-hidden">
      <DotGrid />
      <Spotlight />

      <div className="container-x relative pt-12 pb-16 md:pt-24 md:pb-24 lg:pt-32 lg:pb-28">
        <Stagger className="max-w-5xl mx-auto text-center">
          <StaggerItem>
            <span className="chip chip-green">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75 animate-ping-slow" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
              </span>
              Crowdfunding agency · Operating since 2016
            </span>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-7 font-display text-[44px] sm:text-6xl md:text-7xl lg:text-[96px] font-semibold leading-[0.95] tracking-[-0.04em] text-[var(--color-ink-900)]">
              We launch hardware
              <br />
              that <UnderlineWord>actually</UnderlineWord> funds.
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-6 mx-auto max-w-3xl text-[15px] sm:text-base md:text-xl text-[var(--color-ink-500)] leading-relaxed px-4 sm:px-0">
              MIMO runs end-to-end Kickstarter &amp; Indiegogo campaigns.
              <br className="hidden md:block" /> Five $1M+ launches. $30M+ raised. $10M+ ad spend. One team.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-4 sm:mt-5 text-[12px] sm:text-sm font-medium text-[var(--color-ink-500)] inline-flex flex-wrap items-center justify-center gap-x-1.5 px-4">
              <span className="text-[var(--color-ink-400)]">Specializing in</span>
              <span className="relative inline-block h-[1.4em] w-[11em] sm:w-[12em] text-[var(--color-accent-deep)] font-semibold overflow-hidden text-left align-middle">
                <RotatingWord words={ROTATING} />
              </span>
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-9 md:mt-11 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 px-4 sm:px-0">
              <a href="#contact" className={cn(buttonClasses("accent", "lg"), "shadow-[var(--shadow-green)]")}>
                Start your campaign
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#work" className={cn(buttonClasses("outline", "lg"))}>
                See $30M raised
              </a>
            </div>
          </StaggerItem>

          <StaggerItem>
            <LiveStatStrip />
          </StaggerItem>
        </Stagger>

        <FadeIn delay={6} className="mt-14 md:mt-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-5xl mx-auto">
            {HERO_CARDS.map((c, i) => (
              <TiltCard key={c.title} delay={i * 0.08}>
                <a
                  href="#work"
                  className="block bg-[var(--color-paper)] border border-[var(--color-ink-100)] rounded-2xl overflow-hidden hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-lift)] transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] bg-[var(--color-paper-soft)]">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      priority={i === 0}
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[var(--color-paper)]/95 backdrop-blur px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-700)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                      Funded
                    </span>
                  </div>
                  <div className="p-4 sm:p-5 border-t border-[var(--color-ink-100)]">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-400)] font-semibold">
                      {c.tag}
                    </p>
                    <p className="mt-1.5 font-display text-lg sm:text-xl font-semibold tracking-tight text-[var(--color-ink-900)]">
                      {c.title}
                    </p>
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <p className="font-display text-2xl sm:text-3xl font-semibold number-display text-[var(--color-ink-900)]">
                        {c.amount}
                      </p>
                      <p className="text-[11px] text-[var(--color-ink-400)] number-display">
                        {c.backers}
                      </p>
                    </div>
                  </div>
                </a>
              </TiltCard>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function UnderlineWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10 text-[var(--color-ink-900)]">{children}</span>
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.7, ease: [0.25, 1, 0.5, 1] }}
        style={{ transformOrigin: "left center" }}
        className="absolute inset-x-0 -bottom-1 h-[16px] sm:h-[20px] md:h-[24px] lg:h-[28px] bg-[var(--color-accent)] -z-0 rounded-sm"
      />
    </span>
  );
}

function LiveStatStrip() {
  return (
    <div className="mt-10 sm:mt-12 inline-flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-4 px-6 py-4 rounded-full bg-[var(--color-paper-soft)] border border-[var(--color-ink-100)]">
      <Stat label="raised" prefix="$" value={30} suffix="M+" />
      <Sep />
      <Stat label="campaigns" value={100} suffix="+" />
      <Sep />
      <Stat label="ad spend" prefix="$" value={10} suffix="M+" />
      <Sep />
      <Stat label="$1M+ launches" value={5} />
    </div>
  );
}

function Stat({
  prefix,
  value,
  suffix,
  label,
}: {
  prefix?: string;
  value: number;
  suffix?: string;
  label: string;
}) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-display text-xl sm:text-2xl font-semibold number-display text-[var(--color-ink-900)]">
        <Counter target={value} prefix={prefix ?? ""} suffix={suffix ?? ""} />
      </span>
      <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.12em] text-[var(--color-ink-400)] font-medium">
        {label}
      </span>
    </div>
  );
}

function Sep() {
  return (
    <span aria-hidden className="hidden sm:inline-block h-4 w-px bg-[var(--color-ink-200)]" />
  );
}

function DotGrid() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10 opacity-[0.55]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, color-mix(in oklab, var(--color-ink-900) 10%, transparent) 1px, transparent 0)",
        backgroundSize: "20px 20px",
        maskImage:
          "radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)",
      }}
    />
  );
}

function Spotlight() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 0%, color-mix(in oklab, var(--color-accent) 12%, transparent), transparent 60%)",
      }}
    />
  );
}

function TiltCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sy = useSpring(ry, { stiffness: 180, damping: 20 });
  const _rotateX = useTransform(sx, (v) => `${v}deg`);
  const _rotateY = useTransform(sy, (v) => `${v}deg`);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  }
  function reset() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15 + delay, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      style={{
        rotateX: sx,
        rotateY: sy,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}
