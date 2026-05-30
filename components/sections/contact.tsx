"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Mail, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { FieldLabel, Input, Select, Textarea } from "@/components/ui/input";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <Suspense fallback={null}>
      <ContactInner dict={dict} />
    </Suspense>
  );
}

function ContactInner({ dict }: { dict: Dictionary }) {
  const isZh = (dict.nav.work as string) === "案例";
  const search = useSearchParams();
  const presetPackage = search?.get("package") ?? "";
  const messageDefault = presetPackage
    ? isZh
      ? `想了解：${presetPackage}\n\n`
      : `Interested in: ${presetPackage}\n\n`
    : "";
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");

    const fd = new FormData(e.currentTarget);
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
        (e.target as HTMLFormElement).reset();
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

  return (
    <section
      id="contact-form"
      className="relative py-20 md:py-28 bg-[var(--color-paper-warm)] overflow-hidden"
    >
      <div className="container-x relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <FadeIn className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
              {isZh ? "联系" : "Contact"}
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
                    {isZh ? "微信" : "WeChat"}
                  </p>
                  <p className="text-[15px] font-medium text-[var(--color-ink-900)]">
                    alligator003
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={2}>
            <form
              onSubmit={onSubmit}
              className="rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] p-6 md:p-8 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.12)]"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="name" required>
                    {dict.contact.name}
                  </FieldLabel>
                  <Input id="name" name="name" required autoComplete="name" />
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
                    autoComplete="email"
                  />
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
                  <Select id="budget" name="budget" defaultValue="">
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
                    rows={5}
                    defaultValue={messageDefault}
                  />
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
                  {isZh ? "提交后,信息会发送至" : "By submitting, your message goes to"} <span className="text-[var(--color-ink-700)] font-medium">hi@mimofb.com</span>.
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
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
