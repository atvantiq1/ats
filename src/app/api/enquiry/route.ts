import { validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { readMailConfig } from "@/lib/mail-config";
import { createRateLimiter } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 8_000;
const RESEND_ENDPOINT = "https://api.resend.com/emails";

// A real visitor sends one enquiry, perhaps a corrected second. Five in ten minutes from one
// address is already generous; beyond that it is a script filling the inbox.
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });

/** The visitor's address as the hosting proxy reports it; one shared key when it is missing. */
function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

/**
 * Reads the body as text, stopping as soon as it passes the byte limit, so an oversized
 * request is never held in memory whole. Returns null when it is too large.
 */
async function readBodyWithin(request: Request, maxBytes: number): Promise<string | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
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

  if (!limiter.take(clientKey(request))) {
    logEvent("info", "rate_limited", { requestId });
    return Response.json({ code: "rate_limited" }, { status: 429, headers: { "Retry-After": "600" } });
  }

  const raw = await readBodyWithin(request, MAX_BODY_BYTES);
  if (raw === null) {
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
