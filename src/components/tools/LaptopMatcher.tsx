"use client";

import { useState } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ChoiceChips } from "@/components/tools/ChoiceChips";
import { Check } from "@/components/TradeIcon";
import { laptopBudgets, laptopQuantities, laptopUses, refurbishedBrands } from "@/content/tools";

interface LaptopMatcherProps {
  fallback: { phone: { display: string; href: string }; email: string };
}

type UseId = (typeof laptopUses)[number]["id"];
type Budget = (typeof laptopBudgets)[number];
type Quantity = (typeof laptopQuantities)[number];

/** "Find my laptop": three taps give a suggested specification and a ready-made request. */
export function LaptopMatcher({ fallback }: LaptopMatcherProps) {
  const [useId, setUseId] = useState<UseId>("office");
  const [budget, setBudget] = useState<Budget>(laptopBudgets[1]);
  const [quantity, setQuantity] = useState<Quantity>(laptopQuantities[0]);

  const use = laptopUses.find((item) => item.id === useId) ?? laptopUses[0];
  const summary = `Refurbished laptop request: ${use.label.toLowerCase()} use, budget ${budget}, quantity ${quantity}. Suggested spec: ${use.spec}.`;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="card grid gap-7 p-6 sm:p-8">
        <ChoiceChips
          label="1. What will you use it for?"
          options={laptopUses.map((item) => ({ value: item.id, label: item.label }))}
          value={useId}
          onChange={setUseId}
        />
        <ChoiceChips
          label="2. Budget per laptop"
          options={laptopBudgets.map((item) => ({ value: item, label: item }))}
          value={budget}
          onChange={setBudget}
        />
        <ChoiceChips
          label="3. How many?"
          options={laptopQuantities.map((item) => ({ value: item, label: item }))}
          value={quantity}
          onChange={setQuantity}
        />
        <div className="rounded-2xl bg-tint p-5" aria-live="polite">
          <p className="text-sm font-semibold text-brand-deep">We suggest</p>
          <p className="mt-1 font-display text-xl font-bold leading-snug">{use.spec}</p>
          <ul className="mt-3 grid gap-1.5 text-[0.9375rem]">
            <li className="flex gap-2">
              <Check className="mt-[0.15em] size-4 flex-none text-brand" /> A++ or A+ condition, tested before delivery
            </li>
            <li className="flex gap-2">
              <Check className="mt-[0.15em] size-4 flex-none text-brand" /> {refurbishedBrands.join(", ")}
            </li>
            {quantity !== "1" ? (
              <li className="flex gap-2">
                <Check className="mt-[0.15em] size-4 flex-none text-brand" /> Same model across the batch where stock allows
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="card self-start p-6 sm:p-7 lg:sticky lg:top-28">
        <p className="font-display text-xl font-bold">Get prices for matching laptops</p>
        <p className="mb-5 mt-1.5 text-[0.9375rem] text-muted">
          We&apos;ll send you the laptops in stock that fit, with prices.
        </p>
        <EnquiryForm
          compact
          hideMessage
          fixedService="Refurbished Laptops"
          extraMessage={summary}
          idPrefix="matcher"
          submitLabel="Send me matching laptops"
          fallback={fallback}
        />
      </div>
    </div>
  );
}
