import Image from "next/image";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

type Proof = {
  src: string;
  brand: string;
  product: string;
  amount: string;
  meta?: string;
  alt: string;
  span?: "wide" | "tall" | "default";
};

const PROOFS: Proof[] = [
  {
    src: "/gator/image10.png",
    brand: "CZUR",
    product: "Product launch visuals",
    amount: "Hero video",
    meta: "detail shots + social cuts",
    alt: "CZUR ET Max product launch visual",
    span: "wide",
  },
  {
    src: "/gator/image11.png",
    brand: "Lofree",
    product: "Lifestyle product content",
    amount: "Social edits",
    meta: "hooks + captions",
    alt: "Lofree Flow 2 lifestyle product visual",
  },
  {
    src: "/gator/image9.png",
    brand: "VIZO",
    product: "Founder and product proof",
    amount: "Launch assets",
    meta: "explainer + paid cuts",
    alt: "VIZO Z1 Pro product visual",
  },
  {
    src: "/gator/image25.png",
    brand: "Funxim",
    product: "Social-first product scenes",
    amount: "Ad variants",
    meta: "vertical + square",
    alt: "Funxim wireless charging product visual",
  },
  {
    src: "/gator/image22.png",
    brand: "Aura Mate Pro",
    product: "Feature-led visuals",
    amount: "Proof assets",
    meta: "detail + comparison",
    alt: "Aura Mate Pro product visual",
    span: "wide",
  },
  {
    src: "/gator/image33.png",
    brand: "Fancy Pro",
    product: "Creator-facing content",
    amount: "Explainer cuts",
    meta: "use cases + captions",
    alt: "Fancy Pro webcam product visual",
  },
  {
    src: "/gator/image41.png",
    brand: "KJM",
    product: "Lifestyle entertainment scenes",
    amount: "Campaign stills",
    meta: "web + social",
    alt: "KJM projector product visual",
  },
  {
    src: "/gator/image46.png",
    brand: "MIHOGO",
    product: "Mobility story assets",
    amount: "Short-form video",
    meta: "hooks + rollout",
    alt: "MIHOGO e-bike product visual",
  },
];

export function ProofGallery({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).proofGallery;
  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
            {copy.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {copy.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {copy.intro}
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[220px] sm:auto-rows-[240px] md:auto-rows-[260px] gap-3 md:gap-4">
          {PROOFS.map((p, i) => (
            <StaggerItem
              key={p.src}
              className={
                p.span === "wide"
                  ? "sm:col-span-2 row-span-2"
                  : ""
              }
            >
              <div
                className={`group relative h-full overflow-hidden rounded-lg ring-1 ring-[var(--color-ink-100)] bg-[var(--color-ink-50)] transition-transform duration-500 hover:-translate-y-1`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={p.span === "wide" ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={i < 2}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-normal text-[var(--color-ink-900)]">
                      {p.brand}
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-lg sm:text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-paper)]">
                      {p.amount}
                    </p>
                    <p className="mt-1 text-[11px] sm:text-[12px] text-white/80">
                      {p.product}
                    </p>
                    {p.meta ? (
                      <p className="mt-0.5 text-[10px] sm:text-[11px] text-white/60 tabular-nums">
                        {p.meta}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
