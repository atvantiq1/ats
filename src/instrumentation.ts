import { missingMailSettings } from "@/lib/mail-config";

/**
 * Runs once when a server starts. Without the mail settings every enquiry fails, so a
 * production server that starts without them says so loudly in its logs from the first second,
 * instead of only when the first visitor's enquiry is lost.
 */
export function register() {
  const missing = missingMailSettings();
  if (missing.length === 0) return;
  const line = JSON.stringify({ scope: "enquiry", event: "mail_not_configured_at_boot", missing });
  if (process.env.NODE_ENV === "production") console.error(line);
  else console.warn(line);
}
