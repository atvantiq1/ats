"use client";

import { useRef, useState, type FormEvent } from "react";
import { Arrow } from "@/components/Arrow";
import {
  ENQUIRY_LIMITS,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry";

interface EnquiryFormProps {
  /** Services to choose from. Ignored when `fixedService` is set. */
  serviceGroups?: { label: string; options: string[] }[];
  /** On a service page the service is already known and is sent without asking. */
  fixedService?: string;
  /** The short form asks only for name, phone and an optional note. */
  compact?: boolean;
  /** Keeps field ids unique when a page holds more than one form. */
  idPrefix?: string;
  submitLabel?: string;
  /** Choices made in a tool on the page; sent ahead of anything the visitor types. */
  extraMessage?: string;
  /** Hides the free-text box when a tool already describes the need. */
  hideMessage?: boolean;
  /** Shown when the enquiry cannot be delivered, so the visitor still has a way through. */
  fallback: { phone: { display: string; href: string }; email: string };
}

type Status = "idle" | "sending" | "sent" | "failed";

const FIELD_ORDER: EnquiryField[] = ["name", "phone", "email", "service", "message"];

export function EnquiryForm({
  serviceGroups = [],
  fixedService,
  compact = false,
  idPrefix = "enquiry",
  submitLabel = "Send enquiry",
  extraMessage,
  hideMessage = false,
  fallback,
}: EnquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const id = (field: string) => `${idPrefix}-${field}`;

  function focusFirstError(found: EnquiryErrors) {
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload: Record<string, FormDataEntryValue> = Object.fromEntries(
      new FormData(event.currentTarget).entries(),
    );
    if (extraMessage) {
      const typed = typeof payload.message === "string" ? payload.message.trim() : "";
      payload.message = typed ? `${extraMessage}\n\n${typed}` : extraMessage;
    }
    const result = validateEnquiry(payload);

    if (!result.ok) {
      setErrors(result.errors);
      setStatus("idle");
      focusFirstError(result.errors);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.status === 422) {
        const body = (await response.json()) as { errors?: EnquiryErrors };
        const serverErrors = body.errors ?? {};
        setErrors(serverErrors);
        setStatus("idle");
        focusFirstError(serverErrors);
        return;
      }
      if (!response.ok) throw new Error(`Enquiry failed with status ${response.status}`);

      formRef.current?.reset();
      setStatus("sent");
    } catch (error) {
      console.error("[enquiry-form] submission failed", error);
      setStatus("failed");
    }
  }

  const describe = (field: EnquiryField) => (errors[field] ? id(`${field}-error`) : undefined);
  const errorText = (field: EnquiryField) =>
    errors[field] ? (
      <p id={id(`${field}-error`)} className="field-error">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-4">
      <div className={compact ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : "grid grid-cols-1 gap-4"}>
        <div className="field">
          <label htmlFor={id("name")}>Your name</label>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={ENQUIRY_LIMITS.name}
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe("name")}
          />
          {errorText("name")}
        </div>

        <div className="field">
          <label htmlFor={id("phone")}>Phone number</label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={ENQUIRY_LIMITS.phone}
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describe("phone")}
          />
          {errorText("phone")}
        </div>
      </div>

      {compact ? null : (
        <div className="field">
          <label htmlFor={id("email")}>
            Email <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={ENQUIRY_LIMITS.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
          />
          {errorText("email")}
        </div>
      )}

      {fixedService ? (
        <input type="hidden" name="service" value={fixedService} />
      ) : (
        <div className="field">
          <label htmlFor={id("service")}>
            Service <span className="font-normal text-muted">(optional)</span>
          </label>
          <select
            id={id("service")}
            name="service"
            defaultValue=""
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describe("service")}
          >
            <option value="">Not sure yet</option>
            {serviceGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {errorText("service")}
        </div>
      )}

      <div className={hideMessage ? "hidden" : "field"}>
        <label htmlFor={id("message")}>
          {compact ? "Quantity, duration or details" : "What do you need?"}{" "}
          <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id={id("message")}
          name="message"
          maxLength={ENQUIRY_LIMITS.typedMessage}
          className={compact ? "!min-h-[5.5rem]" : undefined}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describe("message")}
        />
        {errorText("message")}
      </div>

      {/* Left empty by people; filled by simple bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={id("company-website")}>Company website</label>
        <input id={id("company-website")} name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className="btn btn-primary w-full sm:w-fit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : submitLabel} <Arrow />
      </button>

      <div role="status" aria-live="polite">
        {status === "sent" ? (
          <p className="rounded-(--radius-control) border border-brand/40 bg-tint p-4 font-medium">
            Thank you. Your enquiry has reached us and we will call you back.
          </p>
        ) : null}
        {status === "failed" ? (
          <p className="rounded-(--radius-control) border border-error/40 bg-error/5 p-4 font-medium">
            We could not send your enquiry just now. Please call{" "}
            <a href={fallback.phone.href} className="link-quiet whitespace-nowrap text-brand-strong">
              {fallback.phone.display}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${fallback.email}`} className="link-quiet text-brand-strong">
              {fallback.email}
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}
