/**
 * Enquiry validation, shared by the form (browser) and the route handler (server).
 * The server never trusts the browser's result and validates again.
 */

export const ENQUIRY_LIMITS = {
  name: 80,
  phone: 20,
  email: 120,
  service: 80,
  message: 1500,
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

function readText(source: Record<string, unknown>, key: string): string {
  const value = source[key];
  return typeof value === "string" ? value.trim() : "";
}

export function validateEnquiry(raw: unknown): EnquiryValidation {
  const source = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const data: EnquiryInput = {
    name: readText(source, "name"),
    phone: readText(source, "phone"),
    email: readText(source, "email"),
    service: readText(source, "service"),
    message: readText(source, "message"),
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
