/**
 * Enquiry validation, shared by the form (browser) and the route handler (server).
 * The server never trusts the browser's result and validates again.
 */

export const ENQUIRY_LIMITS = {
  name: 80,
  phone: 20,
  email: 120,
  service: 80,
  /** What a visitor can type in the message box. */
  typedMessage: 1500,
  /** The whole message: typed text plus a summary a planning tool may put in front of it. */
  message: 2000,
} as const;

export interface EnquiryInput {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export type EnquiryField = keyof EnquiryInput;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryValidation =
  | { ok: true; data: EnquiryInput }
  | { ok: false; errors: EnquiryErrors };

const PHONE_PATTERN = /^\+?[0-9][0-9\s-]{8,17}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Control characters never belong in a form field. One-line fields lose line breaks too,
// so a name can never add lines to an email subject.
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const LINE_BREAKS = /[\r\n\t]+/g;

function readText(source: Record<string, unknown>, key: string, multiline = false): string {
  const value = source[key];
  if (typeof value !== "string") return "";
  const clean = value.replace(CONTROL_CHARACTERS, "");
  return (multiline ? clean.replace(/\r\n?/g, "\n") : clean.replace(LINE_BREAKS, " ")).trim();
}

export function validateEnquiry(raw: unknown): EnquiryValidation {
  const source = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const data: EnquiryInput = {
    name: readText(source, "name"),
    phone: readText(source, "phone"),
    email: readText(source, "email"),
    service: readText(source, "service"),
    message: readText(source, "message", true),
  };
  const errors: EnquiryErrors = {};

  if (!data.name) {
    errors.name = "Enter your name.";
  } else if (data.name.length > ENQUIRY_LIMITS.name) {
    errors.name = `Keep your name under ${ENQUIRY_LIMITS.name} characters.`;
  }

  if (!data.phone) {
    errors.phone = "Enter a phone number we can call you on.";
  } else if (!PHONE_PATTERN.test(data.phone) || data.phone.length > ENQUIRY_LIMITS.phone) {
    errors.phone = "Enter a valid phone number, for example 98765 43210.";
  }

  if (data.email && (!EMAIL_PATTERN.test(data.email) || data.email.length > ENQUIRY_LIMITS.email)) {
    errors.email = "Enter a valid email address, or leave it empty.";
  }

  if (data.service.length > ENQUIRY_LIMITS.service) {
    errors.service = "Choose a service from the list.";
  }

  if (data.message.length > ENQUIRY_LIMITS.message) {
    errors.message = `Keep your message under ${ENQUIRY_LIMITS.message} characters.`;
  }

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data };
}
