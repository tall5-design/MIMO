import { Check, X } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

type Row = {
  category: string;
  diy: string;
  mimo: string;
  diyOk?: boolean;
};

const ROWS: Row[] = [
  {
    category: "Pre-launch email list",
    diy: "Hope your friends sign up",
    mimo: "10,000+ qualified leads inside six weeks",
  },
  {
    category: "Day-one funding",
    diy: "Refresh the page in the middle of the night",
    mimo: "Funded in hours, often the first 60 minutes",
  },
  {
    category: "Ad creative",
    diy: "iPhone footage in iMovie",
    mimo: "Studio film plus 5+ ad variants tested against each other in market",
  },
  {
    category: "Meta and Google ads",
    diy: "Burn $10k learning what doesn't work",
    mimo: "$10M+ spend history · daily optimisation · warmed accounts",
  },
  {
    category: "PR coverage",
    diy: "Cold-email TechCrunch and hope",
    mimo: "Warm intros to outlets we have placed campaigns into · vetted paid creators · transparent rates",
  },
  {
    category: "Kickstarter verification",
    diy: "Stuck on a chargeback clause for three weeks",
    mimo: "Done it 100+ times — usually same-week ready",
  },
  {
    category: "Risk if the launch underperforms",
    diy: "100% on you",
    mimo: "Refund clause in the contract · revenue-share option",
  },
  {
    category: "Fulfillment after the campaign closes",
    diy: "Spreadsheet meltdown around month four",
    mimo: "BackerKit · 3PL · freight · Shopify handover, all in-house",
  },
];

export function Comparison() {
  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper-warm)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
            DIY vs MIMO
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            What flips when you bring us in.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            Same product, same budget, different operator. Honest side-by-side — including the parts most agencies hide.
          </p>
        </FadeIn>

        <FadeIn className="mt-12 md:mt-16" delay={1}>
          <div className="rounded-3xl bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] overflow-hidden">
            <div className="hidden md:grid grid-cols-12 px-6 py-4 bg-[var(--color-ink-50)] text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-ink-500)]">
              <div className="col-span-4">Workstream</div>
              <div className="col-span-4 flex items-center gap-2">
                <X className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                Doing it yourself
              </div>
              <div className="col-span-4 flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                With MIMO
              </div>
            </div>
            <Stagger className="divide-y divide-[var(--color-ink-100)]">
              {ROWS.map((row, i) => (
                <StaggerItem key={row.category}>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-0 px-5 md:px-6 py-5 hover:bg-[var(--color-paper-warm)] transition-colors">
                    <div className="md:col-span-4">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-400)] font-semibold md:hidden">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <p className="font-display text-base md:text-lg font-semibold text-[var(--color-ink-900)]">
                        {row.category}
                      </p>
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)] md:hidden" />
                      <span className="text-[14px] sm:text-[15px] text-[var(--color-ink-500)] leading-snug">
                        {row.diy}
                      </span>
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)] md:hidden" />
                      <span className="text-[14px] sm:text-[15px] text-[var(--color-ink-900)] font-medium leading-snug">
                        {row.mimo}
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
