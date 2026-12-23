"use client";

import { useState } from "react";
import { ChoiceChips } from "@/components/tools/ChoiceChips";
import { NumberStepper } from "@/components/tools/NumberStepper";
import { ToolResult } from "@/components/tools/ToolResult";

interface LicencePickerProps {
  fallback: { phone: { display: string; href: string }; email: string };
}

/** Up to this many computers, a home-style product usually fits; above it, an office console. */
const HOME_UP_TO = 3;

/** Antivirus licence picker: computer count suggests Quick Heal or Seqrite. */
export function LicencePicker({ fallback }: LicencePickerProps) {
  const [computers, setComputers] = useState(10);
  const [kind, setKind] = useState<"New licence" | "Renewal">("New licence");
  const [years, setYears] = useState<"1 year" | "2 years" | "3 years">("1 year");

  const product = computers <= HOME_UP_TO ? "Quick Heal" : "Seqrite endpoint security";
  const why =
    computers <= HOME_UP_TO
      ? "Simple protection for a few computers."
      : "Manage every computer in your office from one console.";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="card grid gap-7 p-6 sm:p-8">
        <NumberStepper label="1. How many computers?" value={computers} onChange={setComputers} min={1} max={5000} />
        <ChoiceChips
          label="2. New or renewal?"
          options={[
            { value: "New licence", label: "New licence" },
            { value: "Renewal", label: "Renewal" },
          ]}
          value={kind}
          onChange={setKind}
        />
        <ChoiceChips
          label="3. For how long?"
          options={[
            { value: "1 year", label: "1 year" },
            { value: "2 years", label: "2 years" },
            { value: "3 years", label: "3 years" },
          ]}
          value={years}
          onChange={setYears}
        />
        <div className="rounded-2xl bg-tint p-5" aria-live="polite">
          <p className="text-sm font-semibold text-brand-deep">We suggest</p>
          <p className="mt-1 font-display text-xl font-bold">{product}</p>
          <p className="mt-1 text-muted">{why}</p>
        </div>
      </div>
      <ToolResult
        heading="Your licence request"
        title={`${computers} computer${computers > 1 ? "s" : ""} · ${product}`}
        lines={[
          { label: "Type", value: kind },
          { label: "Length", value: years },
        ]}
        summary={`Antivirus request: ${kind.toLowerCase()} of ${product} for ${computers} computer(s), ${years}.`}
        service="Quick Heal and Seqrite Antivirus"
        idPrefix="licence"
        submitLabel="Get my licence quote"
        fallback={fallback}
      />
    </div>
  );
}
