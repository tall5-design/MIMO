import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes } from "react";

const fieldBase =
  "block w-full rounded-lg bg-[var(--color-paper)] border border-[var(--color-ink-200)] px-4 py-3 text-[15px] text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-300)] transition-[border-color,box-shadow] duration-200 outline-none focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[color-mix(in_oklab,var(--color-accent)_24%,transparent)] disabled:opacity-50";

// Visual + focus-ring treatment applied when a field is in an invalid state.
// Toggled via the `error` prop (which also drives aria-invalid for a11y).
const fieldError =
  "border-[var(--color-danger,#dc2626)] focus:border-[var(--color-danger,#dc2626)] focus:ring-[color-mix(in_oklab,var(--color-danger,#dc2626)_22%,transparent)]";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { error?: boolean }
>(({ className, error, "aria-invalid": ariaInvalid, ...rest }, ref) => (
  <input
    ref={ref}
    aria-invalid={ariaInvalid ?? (error ? true : undefined)}
    className={cn(fieldBase, "h-12", error && fieldError, className)}
    {...rest}
  />
));
Input.displayName = "Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean }
>(({ className, error, "aria-invalid": ariaInvalid, ...rest }, ref) => (
  <textarea
    ref={ref}
    aria-invalid={ariaInvalid ?? (error ? true : undefined)}
    className={cn(fieldBase, "min-h-[140px] resize-y", error && fieldError, className)}
    {...rest}
  />
));
Textarea.displayName = "Textarea";

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement> & { error?: boolean }
>(({ className, children, error, "aria-invalid": ariaInvalid, ...rest }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        aria-invalid={ariaInvalid ?? (error ? true : undefined)}
        className={cn(
          fieldBase,
          "h-12 appearance-none pr-10 bg-[var(--color-paper)]",
          error && fieldError,
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-500)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M5 8l5 5 5-5" />
      </svg>
    </div>
  ),
);
Select.displayName = "Select";

export function FieldLabel({
  children,
  htmlFor,
  required,
}: {
  children: React.ReactNode;
  htmlFor: string;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-[13px] font-medium text-[var(--color-ink-700)] mb-1.5"
    >
      {children}
      {required ? <span className="text-[var(--color-accent)] ml-0.5">*</span> : null}
    </label>
  );
}
