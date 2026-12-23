"use client";

interface ChoiceChipsProps<T extends string> {
  label: string;
  options: readonly { value: T; label: string; hint?: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Larger option cards with a hint line, in place of compact chips. */
  cards?: boolean;
}

/** A single-choice group drawn as chips or cards; it is a radio group to assistive technology. */
export function ChoiceChips<T extends string>({ label, options, value, onChange, cards = false }: ChoiceChipsProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2.5 text-sm font-semibold text-muted">{label}</legend>
      <div className={cards ? "grid gap-2 sm:grid-cols-3" : "flex flex-wrap gap-2"}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <label
              key={option.value}
              className={`cursor-pointer border transition-all duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-strong ${
                cards ? "rounded-xl p-3.5" : "rounded-full px-4 py-2 text-[0.9375rem] font-medium"
              } ${
                selected
                  ? "border-brand-strong bg-tint text-brand-deep shadow-[0_0_0_1px_var(--color-brand-strong)]"
                  : "border-line bg-page hover:border-brand/50"
              }`}
            >
              <input
                type="radio"
                className="sr-only"
                name={label}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
              />
              <span className={cards ? "block font-semibold leading-snug" : undefined}>{option.label}</span>
              {cards && option.hint ? <span className="mt-1 block text-sm text-muted">{option.hint}</span> : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
