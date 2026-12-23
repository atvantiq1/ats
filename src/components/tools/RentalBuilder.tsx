"use client";

import { useMemo, useState } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ChoiceChips } from "@/components/tools/ChoiceChips";
import { rentalDurations, rentalEquipment } from "@/content/tools";

interface RentalBuilderProps {
  fallback: { phone: { display: string; href: string }; email: string };
}

type Duration = (typeof rentalDurations)[number];

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 500;
const BULK_FROM = 10;

/**
 * "Build your rental": the visitor describes exactly what they need in a few taps,
 * sees it as one line, and sends it with their name and number.
 */
export function RentalBuilder({ fallback }: RentalBuilderProps) {
  const [equipmentId, setEquipmentId] = useState(rentalEquipment[0].id);
  const equipment = rentalEquipment.find((item) => item.id === equipmentId) ?? rentalEquipment[0];
  const [optionId, setOptionId] = useState(equipment.options[1]?.id ?? equipment.options[0].id);
  const [quantity, setQuantity] = useState(5);
  const [duration, setDuration] = useState<Duration>("1 month");
  const [city, setCity] = useState("");

  const option = equipment.options.find((item) => item.id === optionId) ?? equipment.options[0];

  const changeEquipment = (id: string) => {
    const next = rentalEquipment.find((item) => item.id === id) ?? rentalEquipment[0];
    setEquipmentId(next.id);
    setOptionId(next.options[Math.min(1, next.options.length - 1)].id);
  };

  const clampQuantity = (value: number) =>
    Math.max(MIN_QUANTITY, Math.min(MAX_QUANTITY, Number.isFinite(value) ? Math.round(value) : MIN_QUANTITY));

  const summary = useMemo(() => {
    const place = city.trim() ? ` in ${city.trim()}` : "";
    return `Rental request: ${quantity} × ${equipment.label} (${option.label}) for ${duration}${place}.`;
  }, [quantity, equipment.label, option.label, duration, city]);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="card grid gap-7 p-6 sm:p-8">
        <ChoiceChips
          label="1. What do you need?"
          options={rentalEquipment.map((item) => ({ value: item.id, label: item.label }))}
          value={equipmentId}
          onChange={changeEquipment}
        />
        <ChoiceChips
          cards
          label="2. Choose a typical setup"
          options={equipment.options.map((item) => ({ value: item.id, label: item.label, hint: item.use }))}
          value={option.id}
          onChange={setOptionId}
        />
        <div>
          <fieldset>
            <legend className="mb-2.5 text-sm font-semibold text-muted">3. How many?</legend>
            <div className="inline-flex items-center rounded-full border border-line bg-page p-1">
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full text-xl font-semibold text-brand-strong transition-colors hover:bg-tint"
                onClick={() => setQuantity((value) => clampQuantity(value - 1))}
                aria-label="One fewer"
              >
                −
              </button>
              <input
                type="number"
                inputMode="numeric"
                min={MIN_QUANTITY}
                max={MAX_QUANTITY}
                value={quantity}
                onChange={(event) => setQuantity(clampQuantity(Number(event.target.value)))}
                className="w-16 bg-transparent text-center font-display text-xl font-bold tabular-nums outline-none"
                aria-label="Quantity"
              />
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full text-xl font-semibold text-brand-strong transition-colors hover:bg-tint"
                onClick={() => setQuantity((value) => clampQuantity(value + 1))}
                aria-label="One more"
              >
                +
              </button>
            </div>
          </fieldset>
        </div>
        <div>
          <ChoiceChips
            label="4. For how long?"
            options={rentalDurations.map((item) => ({ value: item, label: item }))}
            value={duration}
            onChange={setDuration}
          />
          <p className="mt-2 text-sm text-muted">Longer rentals usually cost less per month.</p>
        </div>
        <div>
          <div className="field">
            <label htmlFor="rental-city" className="!text-sm !text-muted">
              5. Where should we deliver? <span className="font-normal">(optional)</span>
            </label>
            <input
              id="rental-city"
              type="text"
              value={city}
              maxLength={60}
              placeholder="e.g. Mohali, Phase 8"
              onChange={(event) => setCity(event.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card self-start overflow-hidden lg:sticky lg:top-28">
        <div className="bg-navy p-6 text-white sm:p-7">
          <p className="text-sm font-semibold text-sky">Your request</p>
          <p className="mt-2 font-display text-2xl font-bold leading-snug" aria-live="polite">
            {quantity} × {equipment.label}
          </p>
          <p className="mt-1 text-white/85">
            {option.label} · {duration}
            {city.trim() ? ` · ${city.trim()}` : ""}
          </p>
          {quantity >= BULK_FROM ? (
            <p className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-sm">
              For a bulk order, we&apos;ll plan delivery and setup with you.
            </p>
          ) : null}
        </div>
        <div className="p-6 sm:p-7">
          <p className="mb-5 text-[0.9375rem] text-muted">Add your name and number, and we&apos;ll call you back with a quote.</p>
          <EnquiryForm
            compact
            hideMessage
            fixedService="IT Rentals"
            extraMessage={summary}
            idPrefix="rental"
            submitLabel="Send my rental request"
            fallback={fallback}
          />
        </div>
      </div>
    </div>
  );
}
