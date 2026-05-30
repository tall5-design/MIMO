import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";
import { Logo } from "@/components/ui/logo";

export function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const common = getSiteCopy(locale).common;
  const links = [
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/work`, label: dict.nav.work },
    { href: `/${locale}/process`, label: dict.nav.process },
    { href: `/${locale}/pricing`, label: dict.nav.pricing },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="bg-[var(--color-ink-900)] text-[var(--color-paper)] py-14 md:py-20">
      <div className="container-x">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-5 [&_*]:!text-[var(--color-paper)]">
            <Logo animate={false} />
            <p className="mt-4 !text-[color-mix(in_oklab,var(--color-paper)_70%,transparent)] text-[14px] sm:text-base max-w-md">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-normal text-[color-mix(in_oklab,var(--color-paper)_50%,transparent)] font-medium">
              {dict.footer.columns.contact}
            </p>
            <ul className="mt-4 space-y-2 text-[14px] sm:text-[15px]">
              <li>
                <a
                  href="mailto:hi@mimofb.com"
                  className="inline-flex min-h-11 items-center text-[var(--color-paper)] hover:text-[var(--color-accent)] transition-colors"
                >
                  hi@mimofb.com
                </a>
              </li>
              <li className="text-[color-mix(in_oklab,var(--color-paper)_70%,transparent)]">{common.wechat}: alligator003</li>
              <li className="text-[color-mix(in_oklab,var(--color-paper)_70%,transparent)]">{common.hongKong}</li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-normal text-[color-mix(in_oklab,var(--color-paper)_50%,transparent)] font-medium">
              {dict.footer.columns.company}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-[14px] sm:text-[15px]">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-[color-mix(in_oklab,var(--color-paper)_80%,transparent)] hover:text-[var(--color-paper)] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 md:mt-16 pt-8 border-t border-[color-mix(in_oklab,var(--color-paper)_10%,transparent)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] sm:text-sm text-[color-mix(in_oklab,var(--color-paper)_55%,transparent)]">
            {dict.footer.rights}
          </p>
          <div className="flex items-center gap-5 text-[12px] sm:text-sm text-[color-mix(in_oklab,var(--color-paper)_55%,transparent)]">
            <Link href={`/${locale}/privacy`} className="inline-flex min-h-11 items-center hover:text-[var(--color-paper)] transition-colors">{dict.footer.privacy}</Link>
            <Link href={`/${locale}/terms`} className="inline-flex min-h-11 items-center hover:text-[var(--color-paper)] transition-colors">{dict.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
