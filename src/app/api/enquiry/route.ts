import { validateEnquiry, type EnquiryInput } from "@/lib/enquiry";

const MAX_BODY_BYTES = 8_000;
const RESEND_ENDPOINT = "https://api.resend.com/emails";

interface MailConfig {
  apiKey: string;
  to: string;
  from: string;
}

function readMailConfig(): MailConfig | null {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  return apiKey && to && from ? { apiKey, to, from } : null;
}

function logEvent(level: "info" | "error", event: string, detail: Record<string, unknown> = {}) {
  const line = JSON.stringify({ scope: "enquiry", event, ...detail, at: new Date().toISOString() });
  if (level === "error") console.error(line);
  else console.info(line);
}

function formatBody(enquiry: EnquiryInput): string {
  return [
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Email: ${enquiry.email || "not given"}`,
    `Service: ${enquiry.service || "not chosen"}`,
    "",
    enquiry.message || "(no message)",
  ].join("\n");
}

/**
 * Receives a website enquiry and forwards it by email.
 * Nothing is stored: the enquiry exists only in the email that is sent.
 */
export async function POST(request: Request) {
  const requestId = crypto.randomUUID();

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return Response.json({ code: "too_large" }, { status: 413 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return Response.json({ code: "invalid_json" }, { status: 400 });
  }

  // Honeypot: a filled hidden field means a bot. Answer as if it worked and drop it.
  const honeypot = (parsed as Record<string, unknown> | null)?.companyWebsite;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    logEvent("info", "honeypot_dropped", { requestId });
    return Response.json({ ok: true });
  }

  const result = validateEnquiry(parsed);
  if (!result.ok) {
    return Response.json({ code: "invalid", errors: result.errors }, { status: 422 });
  }

  const config = readMailConfig();
  if (!config) {
    logEvent("error", "mail_not_configured", { requestId });
    return Response.json({ code: "not_configured" }, { status: 503 });
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        // Lets the mail provider drop an accidental double send of the same request.
        "Idempotency-Key": requestId,
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        subject: `Website enquiry from ${result.data.name}`,
        text: formatBody(result.data),
        ...(result.data.email ? { reply_to: result.data.email } : {}),
      }),
    });

    if (!response.ok) {
      logEvent("error", "mail_rejected", { requestId, status: response.status });
      return Response.json({ code: "delivery_failed" }, { status: 502 });
    }
  } catch (error) {
    logEvent("error", "mail_request_failed", {
      requestId,
      message: error instanceof Error ? error.message : "unknown",
    });
    return Response.json({ code: "delivery_failed" }, { status: 502 });
  }

  logEvent("info", "delivered", { requestId });
  return Response.json({ ok: true });
}
