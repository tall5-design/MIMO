"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { Logo } from "@/components/ui/logo";
import { buttonClasses } from "@/components/ui/button";
import { LocaleToggle } from "@/components/locale-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

type NavItem = { href: string; label: string };

export function Nav({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const items: NavItem[] = [
    { href: `/${locale}/work`, label: dict.nav.work },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/process`, label: dict.nav.process },
    { href: `/${locale}/pricing`, label: dict.nav.pricing },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/blog`, label: dict.nav.blog },
    { href: `/${locale}/pitch`, label: dict.nav.pitch },
  ];

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [open]);

  function onItemClick() {
    setOpen(false);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[var(--color-paper)]/85 backdrop-blur-md border-b border-[var(--color-ink-100)]"
          : "bg-transparent",
      )}
    >
      <div className="container-x flex h-16 lg:h-20 items-center justify-between gap-4">
        <Link href={`/${locale}`} className="inline-flex min-h-11 shrink-0 items-center">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {items.map((it) => {
            const active = isActive(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center px-3 py-2 text-[14px] font-medium transition-colors duration-200",
                  active
                    ? "text-[var(--color-accent-deep)]"
                    : "text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]",
                )}
              >
                {it.label}
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-[var(--color-accent)] transition-transform duration-300 origin-left",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 lg:gap-3">
          <ThemeToggle />
          <LocaleToggle current={locale} />
          <Link
            href={`/${locale}/contact`}
            className={cn(
              buttonClasses("dark", "sm"),
              "hidden sm:inline-flex",
            )}
          >
            {dict.nav.cta}
          </Link>
          <button
            type="button"
            aria-label={locale === "zh" ? "打开菜单" : "Menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-ink-100)] bg-[var(--color-paper)] text-[var(--color-ink-900)]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="lg:hidden border-t border-[var(--color-ink-100)] bg-[var(--color-paper)]">
          <div className="container-x py-4 flex flex-col gap-1">
            {items.map((it) => {
              const active = isActive(it.href);
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  onClick={onItemClick}
                  className={cn(
                    "flex items-center justify-between px-2 py-3 text-[15px] font-medium border-b border-[var(--color-ink-100)] last:border-b-0 transition-colors",
                    active
                      ? "text-[var(--color-accent-deep)]"
                      : "text-[var(--color-ink-700)]",
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    {active ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                    ) : null}
                    {it.label}
                  </span>
                </Link>
              );
            })}
            <Link
              href={`/${locale}/contact`}
              onClick={() => setOpen(false)}
              className={cn(buttonClasses("dark", "md"), "mt-3 w-full")}
            >
              {dict.nav.cta}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
