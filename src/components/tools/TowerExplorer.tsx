"use client";

import { useState } from "react";

type Zone = "antennas" | "members" | "joints" | "foundation" | "building";

const ZONES: { id: Zone; label: string; checked: string; needed: string }[] = [
  {
    id: "antennas",
    label: "Antennas and mounts",
    checked: "The size, height and number of existing and new antennas, and the mounts that hold them. Loading comes from their surface area, not their weight.",
    needed: "Current and planned antenna list with sizes and heights.",
  },
  {
    id: "members",
    label: "Legs and bracing",
    checked: "Every leg and bracing member: section type (angular, tubular or hybrid), size and condition, against the extra load.",
    needed: "Tower drawings if available; otherwise we survey the tower in detail.",
  },
  {
    id: "joints",
    label: "Joints and bolts",
    checked: "Connections between members: bolts, plates and welds, for strength and corrosion.",
    needed: "Site access for a physical check.",
  },
  {
    id: "foundation",
    label: "Foundation",
    checked: "Whether the foundation can carry the added load, supported by soil testing and non-destructive testing where needed.",
    needed: "Foundation drawings if available; soil and concrete tests otherwise.",
  },
  {
    id: "building",
    label: "Building below (rooftop sites)",
    checked: "On rooftop towers and poles, the building is a second structure. We check its stability under the tower's load.",
    needed: "Building details and access to the roof and columns.",
  },
];

const RESULTS = [
  { title: "Safe and sharable", meaning: "The tower can carry the extra antennas and can be shared further.", next: "Go ahead and add the load.", tone: "bg-[#e3f6e7] text-[#0f6630] border-[#8fcfa4]" },
  { title: "Safe and non-sharable", meaning: "The tower is safe as it is but cannot take more antennas.", next: "No more sharing, or strengthen it first.", tone: "bg-[#fff6dc] text-[#7a5200] border-[#e6c35c]" },
  { title: "Unsafe and non-sharable", meaning: "The tower is over its safe capacity.", next: "Strengthening design and work, or relocation.", tone: "bg-[#fdecea] text-[#8f2416] border-[#e9a29a]" },
];

const HIGHLIGHT = "var(--color-brand)";
const IDLE = "#9db2d0";

/** A tower drawing whose parts can be selected to see what a validation checks there. */
export function TowerExplorer() {
  const [zone, setZone] = useState<Zone>("antennas");
  const active = ZONES.find((item) => item.id === zone) ?? ZONES[0];
  const stroke = (id: Zone) => (zone === id ? HIGHLIGHT : IDLE);

  return (
    <div className="grid gap-10">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <svg viewBox="0 0 240 440" className="mx-auto w-full max-w-[16rem]" role="img" aria-label={`Tower diagram with ${active.label.toLowerCase()} highlighted`}>
          {/* Building below (rooftop) */}
          <rect x="20" y="392" width="200" height="40" rx="4" fill={zone === "building" ? "var(--color-tint)" : "#f3f6fb"} stroke={stroke("building")} strokeWidth="2" />
          {/* Foundation */}
          <rect x="56" y="372" width="128" height="20" rx="3" fill={zone === "foundation" ? "var(--color-tint)" : "#ffffff"} stroke={stroke("foundation")} strokeWidth="2.5" />
          {/* Legs */}
          <path d="M72 372L108 70M168 372L132 70" stroke={stroke("members")} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Bracing */}
          <path d="M78 322H162M86 262H154M94 202H146M101 142H139M78 322L154 262M162 322L86 262M86 262L146 202M154 262L94 202M94 202L139 142M146 202L101 142M101 142L132 80M139 142L108 80" stroke={stroke("members")} strokeWidth="2" fill="none" />
          {/* Joints */}
          {[
            [78, 322], [162, 322], [86, 262], [154, 262], [94, 202], [146, 202], [101, 142], [139, 142],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={zone === "joints" ? 6 : 4} fill={zone === "joints" ? HIGHLIGHT : "#ffffff"} stroke={stroke("joints")} strokeWidth="2" />
          ))}
          {/* Antennas and mounts */}
          <path d="M120 70V28" stroke={stroke("antennas")} strokeWidth="2.5" />
          {[
            [78, 80], [148, 80], [72, 140], [154, 140],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="14" height="44" rx="2" fill={zone === "antennas" ? HIGHLIGHT : "#ffffff"} stroke={stroke("antennas")} strokeWidth="2" />
          ))}
        </svg>

        <div>
          <div role="group" aria-label="Parts of the tower" className="flex flex-wrap gap-2">
            {ZONES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={zone === item.id}
                onClick={() => setZone(item.id)}
                className={`rounded-full border px-4 py-2 text-[0.9375rem] font-medium transition-colors ${
                  zone === item.id ? "border-brand-strong bg-brand-strong text-white" : "border-line bg-page hover:border-brand/50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div key={active.id} className="message-in card mt-5 p-6" aria-live="polite">
            <h3 className="heading">{active.label}</h3>
            <p className="mt-3">
              <span className="font-semibold">What we check: </span>
              <span className="text-muted">{active.checked}</span>
            </p>
            <p className="mt-3">
              <span className="font-semibold">What we need from you: </span>
              <span className="text-muted">{active.needed}</span>
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="heading">Every report ends with one of three results</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {RESULTS.map((result) => (
            <article key={result.title} data-reveal-item className={`rounded-(--radius-card) border p-6 ${result.tone}`}>
              <p className="font-display text-xl font-bold">{result.title}</p>
              <p className="mt-2 text-text">{result.meaning}</p>
              <p className="mt-3 text-sm font-semibold">Next step: {result.next}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
