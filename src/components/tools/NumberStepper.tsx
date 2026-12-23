"use client";

interface NumberStepperProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

/** A labelled number with minus and plus buttons; typing a number works too. */
export function NumberStepper({ label, value, onChange, min = 0, max = 500 }: NumberStepperProps) {
  const clamp = (next: number) => Math.max(min, Math.min(max, Number.isFinite(next) ? Math.round(next) : min));
  const inputId = `stepper-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div>
      <label htmlFor={inputId} className="mb-2.5 block text-sm font-semibold text-muted">
        {label}
      </label>
      <div className="inline-flex items-center rounded-full border border-line bg-page p-1">
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full text-xl font-semibold text-brand-strong transition-colors hover:bg-tint"
          onClick={() => onChange(clamp(value - 1))}
          aria-label={`${label}: one fewer`}
        >
          −
        </button>
        <input
          id={inputId}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(event) => onChange(clamp(Number(event.target.value)))}
          className="w-16 bg-transparent text-center font-display text-xl font-bold tabular-nums outline-none"
        />
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full text-xl font-semibold text-brand-strong transition-colors hover:bg-tint"
          onClick={() => onChange(clamp(value + 1))}
          aria-label={`${label}: one more`}
        >
          +
        </button>
      </div>
    </div>
  );
}
