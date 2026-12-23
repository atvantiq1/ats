"use client";

import { useState } from "react";
import { Check } from "@/components/TradeIcon";

type Mode = "cloud" | "onprem";

const MODES: Record<Mode, { label: string; flow: string[]; need: string[]; bestFor: string[] }> = {
  cloud: {
    label: "Cloud dialler",
    flow: ["Your agents", "Internet", "Cloud dialler", "Your customers"],
    need: ["Computers or laptops with headsets", "A steady internet connection"],
    bestFor: ["Teams that work from more than one place", "Getting started quickly", "No hardware to look after"],
  },
  onprem: {
    label: "On-premises dialler",
    flow: ["Your agents", "Your server", "GSM gateway or EPABX", "Your customers"],
    need: ["A server at your office", "A GSM gateway or EPABX lines", "Computers with headsets"],
    bestFor: ["Keeping call records on your own server", "Using SIM cards or lines you already have", "Large teams in one office"],
  },
};

/** Cloud or on-premises: one switch changes the diagram and the lists beside it. */
export function DiallerToggle() {
  const [mode, setMode] = useState<Mode>("cloud");
  const current = MODES[mode];

  return (
    <div className="grid gap-8">
      <div role="group" aria-label="Dialler type" className="mx-auto grid w-full max-w-md grid-cols-2 rounded-full border border-line bg-page p-1">
        {(Object.keys(MODES) as Mode[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
            className={`rounded-full py-2.5 font-semibold transition-colors ${mode === key ? "bg-brand-strong text-white" : "text-muted hover:text-text"}`}
          >
            {MODES[key].label}
          </button>
        ))}
      </div>

      <ol className="flex flex-col items-stretch gap-3 md:flex-row md:items-center" aria-live="polite" aria-label={`How a ${current.label.toLowerCase()} connects`}>
        {current.flow.map((step, index) => (
          <li key={`${mode}-${step}`} className="message-in flex flex-1 items-center gap-3" style={{ animationDelay: `${index * 90}ms` }}>
            <span className={`card flex-1 p-4 text-center font-semibold ${index === 2 ? "border-brand-strong bg-tint text-brand-deep" : ""}`}>
              {step}
            </span>
            {index < current.flow.length - 1 ? (
              <svg className="hidden flex-none text-brand md:block" width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 10h13.5M11 4.5l5.5 5.5-5.5 5.5" />
              </svg>
            ) : null}
          </li>
        ))}
      </ol>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-6">
          <h3 className="heading">What you need</h3>
          <ul className="mt-4 grid gap-2.5">
            {current.need.map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check className="mt-[0.2em] flex-none text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h3 className="heading">Best for</h3>
          <ul className="mt-4 grid gap-2.5">
            {current.bestFor.map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check className="mt-[0.2em] flex-none text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
