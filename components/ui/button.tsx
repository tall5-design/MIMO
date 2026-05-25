import { cn } from "@/lib/utils";
import { forwardRef, type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "outline" | "dark" | "accent";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-[var(--color-ink-900)] text-[var(--color-paper)] hover:bg-[var(--color-ink-700)]",
  accent:
    "bg-[var(--color-accent)] text-[var(--color-paper)] hover:bg-[var(--color-accent-hover)]",
  ghost:
    "bg-transparent text-[var(--color-ink-900)] hover:bg-[var(--color-ink-50)]",
  outline:
    "bg-[var(--color-paper)] text-[var(--color-ink-900)] ring-1 ring-inset ring-[var(--color-ink-200)] hover:ring-[var(--color-ink-900)]",
  dark: "bg-[var(--color-ink-900)] text-[var(--color-paper)] hover:bg-[var(--color-ink-700)]",
};

const SIZES: Record<Size, string> = {
  sm: "h-11 px-4 text-sm gap-1.5",
  md: "h-11 px-5 text-[15px] gap-2",
  lg: "h-14 px-7 text-base gap-2",
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...rest }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium tracking-normal",
        "transition-colors duration-200 ease-out",
        "disabled:opacity-50 disabled:pointer-events-none",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    />
  ),
);
Button.displayName = "Button";

export const buttonClasses = (
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
) =>
  cn(
    "inline-flex items-center justify-center rounded-full font-medium tracking-normal",
    "transition-colors duration-200 ease-out",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
