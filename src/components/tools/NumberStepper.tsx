"use client";

import { useId, useState } from "react";

interface NumberStepperProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

/**
 * A labelled number with minus and plus buttons; typing a number works too.
 * While the visitor types, the field keeps exactly what they typed (so it can be cleared
 * and retyped); a number in range is passed on at once, and anything else is settled on blur.
 */
export function NumberStepper({ label, value, onChange, min = 0, max = 500 }: NumberStepperProps) {
  const inputId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  // Button labels read "How many?: one more", without the step number.
  const spokenLabel = label.replace(/^\d+\.\s*/, "");

  const clamp = (next: number) => Math.max(min, Math.min(max, Math.round(next)));
  const inRange = (next: number) => Number.isFinite(next) && next >= min && next <= max;

  const step = (delta: number) => {
    setDraft(null);
    onChange(clamp(value + delta));
  };

  const type = (text: string) => {
    setDraft(text);
    const next = Number(text);
    if (text.trim() !== "" && inRange(next)) onChange(Math.round(next));
  };

  const settle = () => {
    if (draft === null) return;
    const next = Number(draft);
    if (draft.trim() !== "" && Number.isFinite(next)) onChange(clamp(next));
    setDraft(null);
  };

  return (
    <div>
      <label htmlFor={inputId} className="mb-2.5 block text-sm font-semibold text-muted">
        {label}
      </label>
      <div className="inline-flex items-center rounded-full border border-line bg-page p-1">
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full text-xl font-semibold text-brand-strong transition-colors hover:bg-tint"
          onClick={() => step(-1)}
          aria-label={`${spokenLabel}: one fewer`}
        >
          −
        </button>
        <input
          id={inputId}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={draft ?? String(value)}
          onChange={(event) => type(event.target.value)}
          onBlur={settle}
          onKeyDown={(event) => {
            if (event.key === "Enter") settle();
          }}
          className="h-10 w-16 bg-transparent text-center font-display text-xl font-bold tabular-nums outline-none"
        />
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full text-xl font-semibold text-brand-strong transition-colors hover:bg-tint"
          onClick={() => step(1)}
          aria-label={`${spokenLabel}: one more`}
        >
          +
        </button>
      </div>
    </div>
  );
}
