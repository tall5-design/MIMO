"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "How long does a campaign take from kickoff to launch day?",
    a: "Typically 8 to 14 weeks. Weeks 1–2 are strategy and audit. Weeks 3–6 are creative production — page, hero film, ad variants — alongside the opening pre-launch ad test. Weeks 7–10 we scale ads and grow the email list past 10,000 qualified leads. Weeks 11–14 are Kickstarter verification, page polish, and launch-day war room. Faster than 8 weeks is possible if your product and paperwork are ready; we have shipped in six.",
  },
  {
    q: "What does 'test before you scale' actually look like in practice?",
    a: "We run $200 to $2,000 in initial ad spend with the real product price disclosed, targeted at developed English-speaking markets first. We watch four numbers: cost per email lead, engagement under ad posts, email open and click rate, and landing page conversion. If those numbers are weak — meaning your category will not support a successful launch at the price you can profitably ship at — we recommend not launching and refund what's left of the retainer. If they hold up, we scale spend toward the 10,000-lead target.",
  },
  {
    q: "Who actually owns the Kickstarter and ad accounts during the campaign?",
    a: "You do, from day one. Before we touch anything we ask you for a brand-controlled email — marketing@yourbrand.com or similar. Every account — Kickstarter, Indiegogo, Meta Business Manager, Google Ads, BackerKit — gets registered under that email and that legal entity. We log in as collaborators. You can revoke our access in a single click and we have no recourse.",
  },
  {
    q: "We are based in mainland China, Hong Kong, or elsewhere in Asia. Can you still run a US-facing campaign for us?",
    a: "Yes — that is most of our work. From Hong Kong we handle entity setup, founder passport verification, bank and credit-card approval through Kickstarter's flow. We localise pages, ads, and email for the US, UK, and Germany. We have also operated launches into Japan, South Korea, and Taiwan, where the rhythms are different but the principles are the same.",
  },
  {
    q: "Which categories will you not take?",
    a: "Software-only, mobile apps, services, charity, and anything where we cannot deeply differentiate on hardware design or feature set. We say no to roughly half of inbound inquiries — the bar is whether we genuinely believe the data will support a successful launch, not whether the project is interesting.",
  },
  {
    q: "How does pricing work? Is it actually transparent?",
    a: "Three tiers, all listed publicly. Audit is $1,500 one-time for a written go / no-go report. Pre-launch starts at $10,000 per month retainer for list-building, page production, and ad creative. Full campaign is revenue share — we only get paid when the campaign funds. PR fees and ad spend are passed through at cost with no hidden markup. You see every invoice.",
  },
  {
    q: "What if our product is not ready — no working samples, no photos, no video?",
    a: "Very common. Our in-house creative team and partner studios can shoot product photography, lifestyle b-roll, and the 60-90 second hero film from a 3D-printed prototype or even renders. We have launched campaigns where the only physical thing on day one was a single hand-built unit on a black backdrop in our studio.",
  },
  {
    q: "How do we get started?",
    a: "Fill out the form on this site, mail hi@mimofb.com, or add WeChat alligator003. We reply inside one business day from Hong Kong. The first call is free with no obligation. If we are not the right fit, we will tell you in that call and refer you to someone better positioned.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <FadeIn className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
              FAQ
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
              The questions everyone asks first.
            </h2>
            <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
              If yours is not here, ask in the form below — we answer fast.
            </p>
          </FadeIn>
          <FadeIn className="lg:col-span-8" delay={1}>
            <ul className="divide-y divide-[var(--color-ink-100)] border-y border-[var(--color-ink-100)]">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-6 py-5 md:py-6 text-left group"
                    >
                      <span className="font-display text-base md:text-lg font-semibold text-[var(--color-ink-900)] group-hover:text-[var(--color-accent-deep)] transition-colors">
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-paper)] rotate-45"
                            : "border-[var(--color-ink-200)] text-[var(--color-ink-700)] group-hover:border-[var(--color-ink-900)]",
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.4,
                            ease: [0.25, 1, 0.5, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-12 text-[14px] sm:text-[15px] text-[var(--color-ink-500)] leading-relaxed">
                            {f.a}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
