"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Mode = "light" | "dark";
const KEY = "mimo-theme";

function readInitial(): Mode {
  if (typeof window === "undefined") return "light";
  const saved = localStorage.getItem(KEY) as Mode | null;
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function apply(mode: Mode) {
  const root = document.documentElement;
  if (mode === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
  root.style.colorScheme = mode;
}

export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const m = readInitial();
    apply(m);
    const t = window.setTimeout(() => {
      setMode(m);
      setMounted(true);
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  function toggle() {
    const next: Mode = mode === "dark" ? "light" : "dark";
    setMode(next);
    apply(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // noop
    }
  }

  if (!mounted) {
    // Avoid SSR/CSR mismatch flash. Render a placeholder.
    return (
      <button
        type="button"
        aria-label="Theme toggle"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-ink-100)] bg-[var(--color-paper)]"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={mode === "dark" ? "Light mode" : "Dark mode"}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-ink-100)] bg-[var(--color-paper)] text-[var(--color-ink-700)] hover:text-[var(--color-ink-900)] hover:border-[var(--color-ink-300)] transition-colors"
    >
      {mode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
