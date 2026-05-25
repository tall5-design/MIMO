import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const SHOTS = [
  "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/121-c3a642d.png/:/cr=t:1.81%25,l:0%25,w:100%25,h:94.72%25/rs=w:740,cg:true",
  "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/4-8061cc9.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:740,cg:true",
  "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/A.png/:/cr=t:1.38%25,l:0%25,w:100%25,h:97.25%25/rs=w:740,cg:true",
  "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/D.png/:/cr=t:5.05%25,l:0%25,w:100%25,h:86.88%25/rs=w:740,cg:true",
  "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/C.png/:/cr=t:4.06%25,l:0%25,w:100%25,h:90.44%25/rs=w:740,cg:true",
  "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/F.png/:/cr=t:5.17%25,l:0%25,w:100%25,h:89.67%25/rs=w:740,cg:true",
  "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/E.png/:/cr=t:6.03%25,l:0%25,w:100%25,h:87.15%25/rs=w:740,cg:true",
  "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/B.png/:/cr=t:0%25,l:2.05%25,w:95.89%25,h:100%25/rs=w:740,cg:true",
  "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/2-b40eb2d.png/:/cr=t:0%25,l:1.13%25,w:86.51%25,h:100%25/rs=w:740,cg:true",
];

export function Results({ dict }: { dict: Dictionary }) {
  return (
    <section id="results" className="py-20 md:py-28 bg-[var(--color-paper-warm)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
            Ads performance
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.results.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {dict.results.subtitle}
          </p>
        </FadeIn>

        <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {SHOTS.map((src, i) => (
            <StaggerItem key={src}>
              <div className="group relative aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-[var(--color-ink-100)] bg-[var(--color-paper)]">
                <Image
                  src={src}
                  alt={`Campaign metric ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl pointer-events-none" />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
