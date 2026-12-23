/** Mail settings for enquiry delivery. Server only: none of these may carry a NEXT_PUBLIC_ prefix. */
export interface MailConfig {
  apiKey: string;
  to: string;
  from: string;
}

const SETTINGS = {
  apiKey: "RESEND_API_KEY",
  to: "ENQUIRY_TO_EMAIL",
  from: "ENQUIRY_FROM_EMAIL",
} as const;

/** The names of the mail settings that are not set, for logs. Never their values. */
export function missingMailSettings(): string[] {
  return Object.values(SETTINGS).filter((name) => !process.env[name]);
}

export function readMailConfig(): MailConfig | null {
  const apiKey = process.env[SETTINGS.apiKey];
  const to = process.env[SETTINGS.to];
  const from = process.env[SETTINGS.from];
  return apiKey && to && from ? { apiKey, to, from } : null;
}
