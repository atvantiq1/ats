"use client";

import { useMemo, useState } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ChoiceChips } from "@/components/tools/ChoiceChips";

interface CameraPickerProps {
  fallback: { phone: { display: string; href: string }; email: string };
}

type Premises = "home" | "shop" | "office" | "warehouse";
type Size = "small" | "medium" | "large";
type Floors = "1" | "2" | "3";
type Outdoor = "yes" | "no";
type Days = "7" | "15" | "30";

/*
 * Rough planning rules, shown to visitors as an estimate only.
 * The client should confirm or adjust these numbers.
 */
const BASE_CAMERAS: Record<Premises, Record<Size, number>> = {
  home: { small: 2, medium: 4, large: 6 },
  shop: { small: 2, medium: 4, large: 6 },
  office: { small: 4, medium: 8, large: 12 },
  warehouse: { small: 6, medium: 10, large: 16 },
};
const PER_EXTRA_FLOOR = 2;
const OUTDOOR_EXTRA = 2;
const RANGE_SPREAD = 2;
const IP_FROM_CAMERAS = 8;
const RECORDER_SIZES = [4, 8, 16, 32];
/** Approximate storage for one 2 MP camera recording all day. */
const GB_PER_CAMERA_DAY = 12;
const DRIVE_SIZES_TB = [1, 2, 4, 6, 8, 10, 12, 16];

const PREMISES: { value: Premises; label: string }[] = [
  { value: "home", label: "Home" },
  { value: "shop", label: "Shop" },
  { value: "office", label: "Office" },
  { value: "warehouse", label: "Warehouse" },
];

/** "How many cameras do I need?": a few taps give a planning estimate and a ready request. */
export function CameraPicker({ fallback }: CameraPickerProps) {
  const [premises, setPremises] = useState<Premises>("shop");
  const [size, setSize] = useState<Size>("medium");
  const [floors, setFloors] = useState<Floors>("1");
  const [outdoor, setOutdoor] = useState<Outdoor>("yes");
  const [days, setDays] = useState<Days>("15");

  const plan = useMemo(() => {
    const low =
      BASE_CAMERAS[premises][size] + (Number(floors) - 1) * PER_EXTRA_FLOOR + (outdoor === "yes" ? OUTDOOR_EXTRA : 0);
    const high = low + RANGE_SPREAD;
    const recorder = RECORDER_SIZES.find((channels) => channels >= high) ?? RECORDER_SIZES[RECORDER_SIZES.length - 1];
    const neededTb = (high * GB_PER_CAMERA_DAY * Number(days)) / 1000;
    const drive = DRIVE_SIZES_TB.find((tb) => tb >= neededTb) ?? DRIVE_SIZES_TB[DRIVE_SIZES_TB.length - 1];
    const type = high >= IP_FROM_CAMERAS ? "IP cameras" : "HD cameras";
    return { low, high, recorder, drive, type };
  }, [premises, size, floors, outdoor, days]);

  const premisesLabel = PREMISES.find((item) => item.value === premises)?.label ?? premises;
  const summary = `CCTV plan request: ${premisesLabel.toLowerCase()}, ${size} size, ${floors === "3" ? "3 or more" : floors} floor(s), outdoor cover ${outdoor}, ${days} days of recording. Estimate: ${plan.low} to ${plan.high} ${plan.type}, ${plan.recorder}-channel recorder, about ${plan.drive} TB storage.`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="card grid gap-7 p-6 sm:p-8">
        <ChoiceChips label="1. Where do you need cameras?" options={PREMISES} value={premises} onChange={setPremises} />
        <ChoiceChips
          label="2. How big is it?"
          options={[
            { value: "small", label: "Small" },
            { value: "medium", label: "Medium" },
            { value: "large", label: "Large" },
          ]}
          value={size}
          onChange={setSize}
        />
        <div className="grid gap-7 sm:grid-cols-2">
          <ChoiceChips
            label="3. Floors"
            options={[
              { value: "1", label: "1" },
              { value: "2", label: "2" },
              { value: "3", label: "3 or more" },
            ]}
            value={floors}
            onChange={setFloors}
          />
          <ChoiceChips
            label="4. Outside areas too?"
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
            value={outdoor}
            onChange={setOutdoor}
          />
        </div>
        <ChoiceChips
          label="5. Keep recordings for"
          options={[
            { value: "7", label: "7 days" },
            { value: "15", label: "15 days" },
            { value: "30", label: "30 days" },
          ]}
          value={days}
          onChange={setDays}
        />
      </div>

      <div className="card self-start overflow-hidden lg:sticky lg:top-28">
        <div className="bg-navy p-6 text-white sm:p-7" aria-live="polite">
          <p className="text-sm font-semibold text-sky">Your estimated setup</p>
          <p className="mt-2 font-display text-3xl font-bold">
            {plan.low}–{plan.high} cameras
          </p>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-white/70">Type</dt>
              <dd className="font-semibold">{plan.type}</dd>
            </div>
            <div>
              <dt className="text-white/70">Recorder</dt>
              <dd className="font-semibold">{plan.recorder} channel</dd>
            </div>
            <div>
              <dt className="text-white/70">Storage</dt>
              <dd className="font-semibold">About {plan.drive} TB</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-white/70">A rough estimate. We confirm the exact plan after seeing your site.</p>
        </div>
        <div className="p-6 sm:p-7">
          <p className="mb-5 text-[0.9375rem] text-muted">Send this plan with your name and number, and we&apos;ll call you back.</p>
          <EnquiryForm
            compact
            hideMessage
            fixedService="CCTV"
            extraMessage={summary}
            idPrefix="cctv"
            submitLabel="Send my CCTV plan"
            fallback={fallback}
          />
        </div>
      </div>
    </div>
  );
}
