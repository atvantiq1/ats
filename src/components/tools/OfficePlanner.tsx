"use client";

import { useMemo, useState } from "react";
import { NumberStepper } from "@/components/tools/NumberStepper";
import { Check } from "@/components/TradeIcon";
import { ToolResult } from "@/components/tools/ToolResult";

interface OfficePlannerProps {
  service: string;
  fallback: { phone: { display: string; href: string }; email: string };
}

const NEEDS = ["Wi-Fi", "Firewall", "Server", "EPABX phones", "CCTV", "Biometric", "IT AMC"] as const;
type Need = (typeof NEEDS)[number];

/*
 * Rough planning rules, shown as an estimate only. The client should confirm them.
 */
const SPARE_POINTS = 1.2; // one point per seat plus room for printers, phones and growth
const SEATS_PER_ACCESS_POINT = 25;
const SWITCH_PORT_SIZES = [8, 16, 24, 48];

/** "Plan your office IT": seats, floors and needs give a rough list of what the office needs. */
export function OfficePlanner({ service, fallback }: OfficePlannerProps) {
  const [seats, setSeats] = useState(20);
  const [floors, setFloors] = useState(1);
  const [needs, setNeeds] = useState<Need[]>(["Wi-Fi", "Firewall"]);

  const toggle = (need: Need) =>
    setNeeds((current) => (current.includes(need) ? current.filter((item) => item !== need) : [...current, need]));

  const plan = useMemo(() => {
    const points = Math.ceil(seats * SPARE_POINTS);
    const largest = SWITCH_PORT_SIZES[SWITCH_PORT_SIZES.length - 1];
    const switchPorts =
      points <= largest
        ? `${SWITCH_PORT_SIZES.find((size) => size >= points) ?? largest}-port switch`
        : `${Math.ceil(points / largest)} × ${largest}-port switches`;
    const accessPoints = Math.max(floors, Math.ceil(seats / SEATS_PER_ACCESS_POINT));
    return { points, switchPorts, accessPoints };
  }, [seats, floors]);

  const lines = [
    { label: "Network points", value: `About ${plan.points}` },
    { label: "Switching", value: plan.switchPorts },
    ...(needs.includes("Wi-Fi") ? [{ label: "Wi-Fi access points", value: `About ${plan.accessPoints}` }] : []),
    ...needs.filter((need) => need !== "Wi-Fi").map((need) => ({ label: need, value: "Included in plan" })),
  ];
  const summary = `Office IT plan request: ${seats} seats on ${floors} floor(s). Needs: ${needs.join(", ") || "network only"}. Estimate: about ${plan.points} network points, ${plan.switchPorts}${needs.includes("Wi-Fi") ? `, about ${plan.accessPoints} Wi-Fi access points` : ""}.`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="card grid gap-7 p-6 sm:p-8">
        <div className="flex flex-wrap gap-8">
          <NumberStepper label="1. Number of seats" value={seats} onChange={setSeats} min={1} max={1000} />
          <NumberStepper label="2. Floors" value={floors} onChange={setFloors} min={1} max={20} />
        </div>
        <fieldset>
          <legend className="mb-2.5 text-sm font-semibold text-muted">3. What do you need?</legend>
          <div className="flex flex-wrap gap-2">
            {NEEDS.map((need) => {
              const selected = needs.includes(need);
              return (
                <label
                  key={need}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[0.9375rem] font-medium transition-all duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-strong ${
                    selected
                      ? "border-brand-strong bg-tint text-brand-deep shadow-[0_0_0_1px_var(--color-brand-strong)]"
                      : "border-line bg-page hover:border-brand/50"
                  }`}
                >
                  <input type="checkbox" className="sr-only" checked={selected} onChange={() => toggle(need)} />
                  <span className="inline-flex items-center gap-1.5">
                    {selected ? (
                      <Check className="size-4" />
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M10 4v12M4 10h12" />
                      </svg>
                    )}
                    {need}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <p className="text-sm text-muted">
          Always included: structured cabling, network switching and testing. We confirm exact quantities after a site visit.
        </p>
      </div>

      <ToolResult
        heading="Your office plan"
        title={`${seats} seats · ${floors} floor${floors > 1 ? "s" : ""}`}
        lines={lines}
        note="A rough estimate to start the conversation."
        summary={summary}
        service={service}
        idPrefix="office"
        submitLabel="Send my office plan"
        fallback={fallback}
      />
    </div>
  );
}
