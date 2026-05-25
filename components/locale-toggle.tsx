"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function LocaleToggle({ current }: { current: Locale }) {
  const pathname = usePathname() ?? "/";

  function swap(target: Locale) {
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 0) return `/${target}`;
    if (locales.includes(parts[0] as Locale)) parts[0] = target;
    else parts.unshift(target);
    return "/" + parts.join("/");
  }

  return (
    <div className="inline-flex min-h-11 items-center rounded-full border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-0.5 text-[12px] font-medium">
      {locales.map((l) => (
        <Link
          key={l}
          href={swap(l)}
          aria-current={l === current ? "true" : undefined}
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center justify-center px-3 py-1.5 rounded-full transition-colors",
            l === current
              ? "bg-[var(--color-ink-900)] text-[var(--color-paper)]"
              : "text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]",
          )}
        >
          {l === "en" ? "EN" : "中"}
        </Link>
      ))}
    </div>
  );
}
