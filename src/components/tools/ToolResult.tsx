"use client";

import { EnquiryForm } from "@/components/EnquiryForm";

interface ToolResultProps {
  heading: string;
  title: string;
  lines: { label: string; value: string }[];
  note?: string;
  summary: string;
  service: string;
  idPrefix: string;
  submitLabel: string;
  fallback: { phone: { display: string; href: string }; email: string };
}

/** The navy result card every planner ends in: what the visitor chose, then a short form. */
export function ToolResult({ heading, title, lines, note, summary, service, idPrefix, submitLabel, fallback }: ToolResultProps) {
  return (
    <div className="card self-start overflow-hidden lg:sticky lg:top-28">
      <div className="bg-navy p-6 text-white sm:p-7" aria-live="polite">
        <p className="text-sm font-semibold text-sky">{heading}</p>
        <p className="mt-2 font-display text-2xl font-bold leading-snug">{title}</p>
        <dl className="mt-4 grid gap-2 text-[0.9375rem]">
          {lines.map((line) => (
            <div key={line.label} className="flex justify-between gap-4 border-b border-white/10 pb-2 last:border-b-0">
              <dt className="text-white/75">{line.label}</dt>
              <dd className="text-right font-semibold">{line.value}</dd>
            </div>
          ))}
        </dl>
        {note ? <p className="mt-3 text-xs text-white/70">{note}</p> : null}
      </div>
      <div className="p-6 sm:p-7">
        <p className="mb-5 text-[0.9375rem] text-muted">Send this with your name and number, and we&apos;ll call you back.</p>
        <EnquiryForm
          compact
          hideMessage
          fixedService={service}
          extraMessage={summary}
          idPrefix={idPrefix}
          submitLabel={submitLabel}
          fallback={fallback}
        />
      </div>
    </div>
  );
}
