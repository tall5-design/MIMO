"use client";

import { useEffect } from "react";
import { RotateCw } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface to the console / monitoring; Vercel captures these.
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center bg-[var(--color-paper)]">
      <Logo animate={false} />
      <h1 className="mt-12 font-display text-3xl sm:text-4xl font-semibold tracking-normal text-[var(--color-ink-900)]">
        Something went wrong
        <span className="block text-[var(--color-ink-400)] text-lg sm:text-xl mt-1">
          出了点问题
        </span>
      </h1>
      <p className="mt-4 max-w-md text-[var(--color-ink-500)]">
        An unexpected error occurred. Try again, or email{" "}
        <a href="mailto:hi@mimofb.com" className="font-semibold text-[var(--color-accent-deep)] hover:underline">
          hi@mimofb.com
        </a>
        . 发生了意外错误，请重试。
      </p>
      {error.digest ? (
        <p className="mt-3 font-mono text-[11px] text-[var(--color-ink-400)]">
          {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] px-5 h-11 text-[14px] font-semibold hover:bg-[var(--color-accent-hover)] transition-colors"
      >
        <RotateCw className="h-4 w-4" />
        Try again · 重试
      </button>
    </main>
  );
}
