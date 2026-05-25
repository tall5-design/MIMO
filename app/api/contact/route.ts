import { NextResponse } from "next/server";

export const runtime = "nodejs";

const RECIPIENT = "hi@mimofb.com";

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

export async function POST(req: Request) {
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

  const subject = `New content inquiry · ${body.name}${body.company ? ` · ${body.company}` : ""}`;

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject,
      from_name: "MIMO content website",
      to: RECIPIENT,
      replyto: body.email,
      name: body.name,
      email: body.email,
      company: body.company ?? "—",
      stage: body.stage ?? "—",
      category: body.category ?? "—",
      budget: body.budget ?? "—",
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
}
