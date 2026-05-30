import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center bg-[var(--color-paper)]">
      <Logo animate={false} />
      <p className="mt-12 font-display text-[88px] sm:text-[120px] font-semibold leading-none tracking-normal text-[var(--color-accent-deep)]">
        404
      </p>
      <h1 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
        Page not found
        <span className="block text-[var(--color-ink-400)] text-lg sm:text-xl mt-1">
          页面未找到
        </span>
      </h1>
      <p className="mt-4 max-w-md text-[var(--color-ink-500)]">
        The page you are looking for moved or never existed. 该页面可能已移动或不存在。
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/en"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] px-5 h-11 text-[14px] font-semibold hover:bg-[var(--color-accent-hover)] transition-colors"
        >
          Back home
        </Link>
        <Link
          href="/zh"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-ink-200)] text-[var(--color-ink-900)] px-5 h-11 text-[14px] font-semibold hover:border-[var(--color-ink-900)] transition-colors"
        >
          返回首页
        </Link>
      </div>
    </main>
  );
}
