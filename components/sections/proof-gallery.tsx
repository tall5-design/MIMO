import Image from "next/image";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

type Proof = {
  src: string;
  brand: string;
  product: string;
  amount: string;
  backers?: string;
  alt: string;
  span?: "wide" | "tall" | "default";
};

const PROOFS: Proof[] = [
  {
    src: "/gator/image10.png",
    brand: "CZUR",
    product: "ET MAX — Professional Book Scanner",
    amount: "$1,129,386",
    backers: "2,042 backers",
    alt: "CZUR ET MAX raised $1.1M on Kickstarter",
    span: "wide",
  },
  {
    src: "/gator/image11.png",
    brand: "Lofree",
    product: "Flow 2 — Smoothest Keyboard",
    amount: "$1,036,106",
    backers: "7,288 backers",
    alt: "Lofree Flow 2 raised $1M on Kickstarter",
  },
  {
    src: "/gator/image9.png",
    brand: "VIZO",
    product: "Z1 Pro — AR Glasses",
    amount: "$662,609",
    backers: "2,017 backers",
    alt: "VIZO Z1 Pro AR raised $662K",
  },
  {
    src: "/gator/image25.png",
    brand: "Funxim",
    product: "Wireless Charging Pad",
    amount: "$522,327",
    backers: "12,581 backers",
    alt: "Funxim raised $522K",
  },
  {
    src: "/gator/image22.png",
    brand: "Aura Mate Pro",
    product: "Updated Document Scanner",
    amount: "$675,448",
    backers: "2,820 backers",
    alt: "Aura Mate Pro raised $675K",
    span: "wide",
  },
  {
    src: "/gator/image33.png",
    brand: "Fancy Pro",
    product: "Ultra Webcam & Video Presenter",
    amount: "$372,872",
    backers: "2,053 backers",
    alt: "Fancy Pro raised $372K",
  },
  {
    src: "/gator/image41.png",
    brand: "KJM",
    product: "Certified Netflix & JBL Projector",
    amount: "$146,008",
    backers: "488 backers",
    alt: "KJM Projector raised $146K",
  },
  {
    src: "/gator/image46.png",
    brand: "MIHOGO",
    product: "NX — Dual-Battery Magnesium E-bike",
    amount: "$161,993",
    backers: "152 backers",
    alt: "MIHOGO NX E-bike raised $162K",
  },
];

export function ProofGallery() {
  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
            Proof, not promises
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            Real campaign pages. Real numbers.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            Screenshots from live Kickstarter & Indiegogo pages we built and operated end-to-end. Backer counts and pledge totals straight from each platform.
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-3 auto-rows-[200px] sm:auto-rows-[240px] md:auto-rows-[260px] gap-3 md:gap-4">
          {PROOFS.map((p, i) => (
            <StaggerItem
              key={p.src}
              className={
                p.span === "wide"
                  ? "col-span-2 row-span-2"
                  : ""
              }
            >
              <div
                className={`group relative h-full overflow-hidden rounded-3xl ring-1 ring-[var(--color-ink-100)] bg-[var(--color-ink-50)] transition-transform duration-500 hover:-translate-y-1`}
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
                    <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-900)]">
                      {p.brand}
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[var(--color-paper)] tabular-nums">
                      {p.amount}
                    </p>
                    <p className="mt-1 text-[11px] sm:text-[12px] text-white/80">
                      {p.product}
                    </p>
                    {p.backers ? (
                      <p className="mt-0.5 text-[10px] sm:text-[11px] text-white/60 tabular-nums">
                        {p.backers}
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
