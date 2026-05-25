"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { FadeIn, Stagger, StaggerItem, motion } from "@/components/motion";

type VideoT = {
  poster: string;
  brand: string;
  product: string;
  raised: string;
  quote: string;
  videoUrl: string;
};

const ITEMS: VideoT[] = [
  {
    poster: "/gator/image10.png",
    brand: "CZUR",
    product: "ET Max · Book Scanner",
    raised: "$1,129,386",
    quote: "Day one funded. Day three past stretch goal.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    poster: "/gator/image11.png",
    brand: "Lofree",
    product: "Flow 2 · Keyboard",
    raised: "$1,036,106",
    quote: "Pre-launch list of 12,400 emails before we opened.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    poster: "/gator/image9.png",
    brand: "VIZO",
    product: "Z1 Pro · AR Glasses",
    raised: "$662,609",
    quote: "Most operationally tight agency we have worked with.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
];

export function VideoTestimonials() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <Play className="h-3 w-3" />
            Video testimonials
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-[-0.025em] text-[var(--color-ink-900)]">
            Founders explain what changed.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            Watch them, not us. Three minutes of founder-to-founder context — what they tried before, what flipped.
          </p>
        </FadeIn>

        <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {ITEMS.map((it, i) => (
            <StaggerItem key={it.brand}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full text-left rounded-2xl border border-[var(--color-ink-100)] bg-[var(--color-paper)] overflow-hidden hover:border-[var(--color-ink-900)] transition-colors"
              >
                <div className="relative aspect-video bg-[var(--color-paper-soft)] overflow-hidden">
                  <Image
                    src={it.poster}
                    alt={it.brand}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] group-hover:scale-105 transition-transform">
                      <Play className="h-5 w-5 ml-0.5" />
                    </span>
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-ink-400)]">
                    {it.brand} · {it.product}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[var(--color-ink-900)]">
                    {it.raised}
                  </p>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-500)] line-clamp-2">
                    &ldquo;{it.quote}&rdquo;
                  </p>
                </div>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <AnimatePresence>
        {open !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl aspect-video rounded-2xl overflow-hidden bg-black"
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="absolute -top-12 right-0 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[var(--color-paper)] hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
              <iframe
                src={ITEMS[open].videoUrl}
                title={`${ITEMS[open].brand} testimonial`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
