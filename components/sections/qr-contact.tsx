"use client";

import Image from "next/image";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy, Mail, MessageCircle, Smartphone } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

const WECHAT_ID = "alligator003";
const EMAIL = "hi@mimofb.com";

export function QrContact({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).qrContact;
  return (
    <section id="contact" className="py-20 md:py-28 bg-[var(--color-paper)] border-y border-[var(--color-ink-100)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl mx-auto text-center">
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

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
          <QrCard
            kicker={copy.wechatKicker}
            label={copy.wechatLabel}
            value={WECHAT_ID}
            qrImage="/wechat-qr.jpg"
            icon={<MessageCircle className="h-4 w-4" />}
            mobileHref="weixin://"
            mobileLabel={copy.wechatMobile}
            scanHint={copy.scanHint}
          />
          <QrCard
            kicker={copy.emailKicker}
            label={copy.emailLabel}
            value={EMAIL}
            qrSvg={`mailto:${EMAIL}?subject=Kickstarter%20launch%20inquiry`}
            icon={<Mail className="h-4 w-4" />}
            mobileHref={`mailto:${EMAIL}`}
            mobileLabel={copy.emailMobile}
            scanHint={copy.scanHint}
          />
        </div>

        <FadeIn className="mt-10 text-center text-[12px] sm:text-sm text-[var(--color-ink-500)]" delay={2}>
          <p className="inline-flex items-center gap-2">
            <Smartphone className="h-3.5 w-3.5" />
            {copy.reply}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

type CardProps = {
  kicker: string;
  label: string;
  value: string;
  icon: React.ReactNode;
  mobileHref: string;
  mobileLabel: string;
  scanHint: string;
  qrSvg?: string;
  qrImage?: string;
};

function QrCard({
  kicker,
  label,
  value,
  icon,
  mobileHref,
  mobileLabel,
  scanHint,
  qrSvg,
  qrImage,
}: CardProps) {
  const [copied, setCopied] = useState(false);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // noop
    }
  }

  return (
    <FadeIn>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 240, damping: 24 }}
        className="relative h-full overflow-hidden rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] p-6 md:p-8 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)]"
      >
        <div className="relative flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)]">
            {icon}
          </span>
          <span className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)]">
            {kicker}
          </span>
        </div>

        <div className="relative mt-6 flex flex-col sm:flex-row items-start gap-5 md:gap-6">
          <div className="shrink-0 rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] p-3 grid place-items-center">
            {qrImage ? (
              <Image
                src={qrImage}
                alt={`${label} QR code`}
                width={132}
                height={196}
                className="rounded-md object-contain"
                priority={false}
              />
            ) : qrSvg ? (
              <QRCodeSVG
                value={qrSvg}
                size={132}
                level="M"
                fgColor="#0a0a0a"
                bgColor="#ffffff"
                marginSize={0}
              />
            ) : null}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] uppercase tracking-normal text-[var(--color-ink-500)] font-medium">
              {label}
            </p>
            <button
              type="button"
              onClick={copyValue}
              className="mt-1 group inline-flex min-h-11 max-w-full items-center gap-2 py-1 text-left"
              aria-label={`${label}: ${value}`}
            >
              <span className="min-w-0 break-all font-display text-base sm:text-lg md:text-xl font-semibold tracking-normal text-[var(--color-ink-900)] group-hover:text-[var(--color-accent-deep)] transition-colors">
                {value}
              </span>
              <span
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors",
                  copied
                    ? "bg-[var(--color-accent)] text-[var(--color-paper)]"
                    : "bg-[var(--color-ink-50)] text-[var(--color-ink-500)] group-hover:bg-[var(--color-ink-900)] group-hover:text-[var(--color-paper)]",
                )}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              </span>
            </button>
            <p className="mt-2 text-[12px] text-[var(--color-ink-500)] hidden md:block">
              {scanHint}
            </p>
            <a
              href={mobileHref}
              className="md:hidden mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-4 py-2 text-[13px] font-medium"
            >
              {mobileLabel}
            </a>
          </div>
        </div>
      </motion.div>
    </FadeIn>
  );
}
