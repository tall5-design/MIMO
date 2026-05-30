import { NextResponse } from "next/server";

export const runtime = "nodejs";

const RECIPIENT = "hi@mimofb.com";
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60_000;
const UPSTREAM_TIMEOUT_MS = 8_000;

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  stage?: string;
  budget?: string;
  category?: string;
  message?: string;
  honeypot?: string;
};

// NOTE / PRODUCTION LIMITATION:
// This in-memory Map rate limiter does NOT persist across serverless
// invocations. On Vercel (and any serverless platform) each function instance
// has its own isolated memory, instances are recycled frequently, and requests
// fan out across many concurrent instances. As a result this limiter only
// throttles bursts that happen to hit the same warm instance and provides no
// reliable cross-request guarantee. For real protection in production, back the
// counter with a shared store such as Vercel KV / Upstash Redis (atomic INCR +
// EXPIRE per IP). Kept in-memory here as a best-effort, dependency-free guard.
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Try again in a minute." },
      { status: 429 },
    );
  }

  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (body.honeypot && body.honeypot.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(body.email)) {
    return NextResponse.json(
      { ok: false, error: "Invalid email address" },
      { status: 400 },
    );
  }

  if (body.message.length > 5000) {
    return NextResponse.json(
      { ok: false, error: "Message too long" },
      { status: 400 },
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey || accessKey === "YOUR_ACCESS_KEY_HERE") {
    console.warn(
      "[contact] WEB3FORMS_ACCESS_KEY not set. Form will not deliver. Submission was:",
      body,
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email service is not configured yet. Email hi@mimofb.com directly.",
      },
      { status: 503 },
    );
  }

  // The optional Select fields (company, stage, category, budget) submit an
  // empty string when left untouched. Normalize each to a single, consistent
  // placeholder so the delivered email is deterministic regardless of whether
  // the value arrived as undefined, "", or whitespace.
  const NOT_PROVIDED = "—";
  const orDash = (v?: string) => {
    const trimmed = v?.trim();
    return trimmed ? trimmed : NOT_PROVIDED;
  };

  const subject = `New Kickstarter launch inquiry · ${body.name}${body.company ? ` · ${body.company}` : ""}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: "MIMO launch website",
        to: RECIPIENT,
        replyto: body.email,
        name: body.name,
        email: body.email,
        company: orDash(body.company),
        stage: orDash(body.stage),
        category: orDash(body.category),
        budget: orDash(body.budget),
        message: body.message,
        botcheck: "",
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[contact] Web3Forms error", res.status, text);
      return NextResponse.json(
        { ok: false, error: "Upstream rejected the submission." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const aborted = err instanceof Error && err.name === "AbortError";
    console.error("[contact] Upstream fetch failed", err);
    return NextResponse.json(
      {
        ok: false,
        error: aborted
          ? "Email service timed out. Email hi@mimofb.com directly."
          : "Could not deliver the message. Email hi@mimofb.com directly.",
      },
      { status: aborted ? 504 : 502 },
    );
  } finally {
    clearTimeout(timer);
  }
}
