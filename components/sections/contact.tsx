"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
  Tag,
} from "lucide-react";
import { toast } from "sonner";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { FieldLabel, Input, Select, Textarea } from "@/components/ui/input";
import { openCalModal } from "@/components/cal-modal";

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = { name?: string; email?: string; message?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <Suspense fallback={null}>
      <ContactInner dict={dict} />
    </Suspense>
  );
}

function ContactInner({ dict }: { dict: Dictionary }) {
  const isZh = (dict.nav.work as string) === "案例";
  const t = (en: string, zh: string) => (isZh ? zh : en);
  const locale = isZh ? "zh" : "en";

  const search = useSearchParams();
  const presetPackage = search?.get("package") ?? "";

  // Map an incoming ?package= pricing tier name to the closest budget option so
  // the budget Select can be pre-selected. Keys cover both locale tier names.
  const budgetForPackage = useMemo<Record<string, number>>(() => {
    // indexes line up with dict.contact.budgetOptions ordering
    return {
      "Launch Audit": 0,
      "Launch Sprint": 1,
      "Full Service": 2,
      上线诊断: 0,
      上线冲刺: 1,
      全案服务: 2,
    };
  }, []);
  const presetBudget =
    presetPackage && presetPackage in budgetForPackage
      ? dict.contact.budgetOptions[budgetForPackage[presetPackage]] ?? ""
      : "";

  const messageDefault = presetPackage
    ? t(`Interested in: ${presetPackage}\n\n`, `想了解：${presetPackage}\n\n`)
    : "";

  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  function validate(values: {
    name: string;
    email: string;
    message: string;
  }): FieldErrors {
    const next: FieldErrors = {};
    if (!values.name.trim()) {
      next.name = t("Please enter your name.", "请填写你的姓名。");
    }
    if (!values.email.trim()) {
      next.email = t("Please enter your email.", "请填写邮箱。");
    } else if (!EMAIL_RE.test(values.email.trim())) {
      next.email = t(
        "Please enter a valid email address.",
        "请输入有效的邮箱地址。",
      );
    }
    if (!values.message.trim()) {
      next.message = t(
        "Tell us a little about what you are launching.",
        "请简单说明你要上线的产品。",
      );
    }
    return next;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: fd.get("name")?.toString() ?? "",
      email: fd.get("email")?.toString() ?? "",
      company: fd.get("company")?.toString() ?? "",
      stage: fd.get("stage")?.toString() ?? "",
      category: fd.get("category")?.toString() ?? "",
      budget: fd.get("budget")?.toString() ?? "",
      message: fd.get("message")?.toString() ?? "",
      honeypot: fd.get("website")?.toString() ?? "",
    };

    const fieldErrors = validate(payload);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setStatus("error");
      // Move focus to the first invalid field for keyboard / screen-reader users.
      const firstKey = (["name", "email", "message"] as const).find(
        (k) => fieldErrors[k],
      );
      if (firstKey) form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json: { ok?: boolean; error?: string } = await res
        .json()
        .catch(() => ({}));

      if (res.ok && json.ok) {
        setStatus("success");
        toast.success(dict.contact.successTitle, {
          description: dict.contact.successBody,
        });
        form.reset();
      } else {
        setStatus("error");
        toast.error(dict.contact.errorTitle, {
          description: json.error ?? dict.contact.errorBody,
        });
      }
    } catch {
      setStatus("error");
      toast.error(dict.contact.errorTitle, {
        description: dict.contact.errorBody,
      });
    }
  }

  // Clear a field-level error as soon as the user starts correcting it.
  function clearError(field: keyof FieldErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  // aria-live status text announced to assistive tech on submit.
  const statusMessage =
    status === "submitting"
      ? dict.contact.submitting
      : status === "success"
        ? `${dict.contact.successTitle} ${dict.contact.successBody}`
        : status === "error" && Object.keys(errors).length > 0
          ? t(
              "Some fields need your attention.",
              "有几项还需要补充或修正一下。",
            )
          : "";

  return (
    <section
      id="contact-form"
      className="relative py-20 md:py-28 bg-[var(--color-paper-warm)] overflow-hidden"
    >
      <div className="container-x relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <FadeIn className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
              {t("Contact", "联系")}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
              {dict.contact.title}
            </h2>
            <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
              {dict.contact.subtitle}
            </p>

            <div className="mt-8 space-y-3">
              <a
                href="mailto:hi@mimofb.com"
                className="flex items-center gap-3 rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] px-5 py-4 hover:ring-[var(--color-ink-300)] transition-all"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[12px] text-[var(--color-ink-500)] font-medium uppercase tracking-normal">
                    {dict.contact.emailUs}
                  </p>
                  <p className="text-[15px] font-medium text-[var(--color-ink-900)]">
                    hi@mimofb.com
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-3 rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] px-5 py-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[color-mix(in_oklab,var(--color-ink-700)_15%,white)] text-[var(--color-ink-900)]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[12px] text-[var(--color-ink-500)] font-medium uppercase tracking-normal">
                    {t("WeChat", "微信")}
                  </p>
                  <p className="text-[15px] font-medium text-[var(--color-ink-900)]">
                    alligator003
                  </p>
                </div>
              </div>

              {/* Alternative path: book a call instead of filling the form */}
              <div className="flex flex-col gap-3 rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                    <CalendarClock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[12px] text-[var(--color-ink-500)] font-medium uppercase tracking-normal">
                      {t("Prefer to book a call?", "想直接聊聊？预约沟通")}
                    </p>
                    <p className="text-[15px] font-medium text-[var(--color-ink-900)]">
                      {t("30 minutes, no pitch", "30 分钟，不推销")}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={openCalModal}
                  className="w-full sm:w-auto shrink-0"
                >
                  {t("Book a call", "预约通话")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={2}>
            {status === "success" ? (
              // Persistent inline confirmation (kept in addition to the toast)
              <div
                role="status"
                className="flex h-full flex-col items-start justify-center rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] p-8 md:p-10 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.12)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[var(--color-ink-900)]">
                  {dict.contact.successTitle}
                </h3>
                <p className="mt-2 text-[var(--color-ink-500)] leading-relaxed">
                  {dict.contact.successBody}
                </p>
                <p className="mt-2 text-[14px] text-[var(--color-ink-500)]">
                  {t(
                    "In the meantime, you can email us at ",
                    "如有急事，也可以直接邮件联系我们：",
                  )}
                  <a
                    href="mailto:hi@mimofb.com"
                    className="font-medium text-[var(--color-accent-deep)] underline underline-offset-2"
                  >
                    hi@mimofb.com
                  </a>
                  .
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    size="md"
                    variant="primary"
                    onClick={openCalModal}
                  >
                    <CalendarClock className="h-4 w-4" />
                    {t("Book a call too", "顺便约个通话")}
                  </Button>
                  <Button
                    type="button"
                    size="md"
                    variant="outline"
                    onClick={() => {
                      setStatus("idle");
                      setErrors({});
                    }}
                  >
                    {t("Send another message", "再发一条")}
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] p-6 md:p-8 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.12)]"
                noValidate
              >
                {presetPackage ? (
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-[12px] font-medium text-[var(--color-accent-deep)]">
                      <Tag className="h-3.5 w-3.5" />
                      {t("Selected package", "已选方案")}: {presetPackage}
                    </span>
                  </div>
                ) : null}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel htmlFor="name" required>
                      {dict.contact.name}
                    </FieldLabel>
                    <Input
                      id="name"
                      name="name"
                      required
                      aria-required="true"
                      autoComplete="name"
                      error={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      onChange={() => clearError("name")}
                    />
                    {errors.name ? (
                      <p
                        id="name-error"
                        className="mt-1.5 text-[12.5px] font-medium text-[var(--color-danger,#dc2626)]"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <FieldLabel htmlFor="email" required>
                      {dict.contact.email}
                    </FieldLabel>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      autoComplete="email"
                      error={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      onChange={() => clearError("email")}
                    />
                    {errors.email ? (
                      <p
                        id="email-error"
                        className="mt-1.5 text-[12.5px] font-medium text-[var(--color-danger,#dc2626)]"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor="company">
                      {dict.contact.company}
                    </FieldLabel>
                    <Input
                      id="company"
                      name="company"
                      autoComplete="organization"
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="stage">{dict.contact.stage}</FieldLabel>
                    <Select id="stage" name="stage" defaultValue="">
                      <option value="" disabled>
                        —
                      </option>
                      {dict.contact.stageOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <FieldLabel htmlFor="category">
                      {dict.contact.category}
                    </FieldLabel>
                    <Select id="category" name="category" defaultValue="">
                      <option value="" disabled>
                        —
                      </option>
                      {dict.contact.categoryOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor="budget">
                      {dict.contact.budget}
                    </FieldLabel>
                    <Select
                      id="budget"
                      name="budget"
                      defaultValue={presetBudget}
                    >
                      <option value="" disabled>
                        —
                      </option>
                      {dict.contact.budgetOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <FieldLabel htmlFor="message" required>
                      {dict.contact.message}
                    </FieldLabel>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      aria-required="true"
                      rows={5}
                      defaultValue={messageDefault}
                      error={!!errors.message}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      onChange={() => clearError("message")}
                    />
                    {errors.message ? (
                      <p
                        id="message-error"
                        className="mt-1.5 text-[12.5px] font-medium text-[var(--color-danger,#dc2626)]"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {/* Honeypot */}
                  <div className="hidden" aria-hidden>
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-[var(--color-ink-500)]">
                    {t(
                      "By submitting, your message goes to",
                      "提交后，信息会发送至",
                    )}{" "}
                    <span className="text-[var(--color-ink-700)] font-medium">
                      hi@mimofb.com
                    </span>
                    .
                  </p>
                  <Button
                    type="submit"
                    size="lg"
                    variant="primary"
                    disabled={status === "submitting"}
                    className="w-full sm:w-auto"
                  >
                    {status === "submitting" ? (
                      dict.contact.submitting
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        {dict.contact.submit}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>

                {/* Consent / privacy line */}
                <p className="mt-3 text-[11.5px] leading-relaxed text-[var(--color-ink-500)]">
                  {t(
                    "By submitting, you agree we may use your details to reply to this inquiry. See our ",
                    "提交即表示你同意我们使用所填信息回复本次咨询。详见我们的",
                  )}
                  <a
                    href={`/${locale}/privacy`}
                    className="font-medium text-[var(--color-accent-deep)] underline underline-offset-2"
                  >
                    {t("privacy policy", "隐私政策")}
                  </a>
                  .
                </p>

                {/* Polite live region for submit status (a11y) */}
                <p aria-live="polite" className="sr-only" role="status">
                  {statusMessage}
                </p>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
