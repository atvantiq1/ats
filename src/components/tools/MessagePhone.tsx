"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "@/components/TradeIcon";

export type Channel = "sms" | "rcs" | "whatsapp";

const CHANNELS: { id: Channel; label: string }[] = [
  { id: "sms", label: "SMS" },
  { id: "rcs", label: "RCS" },
  { id: "whatsapp", label: "WhatsApp" },
];

/** How many message steps each channel's demo plays. */
const STEPS: Record<Channel, number> = { sms: 1, rcs: 2, whatsapp: 3 };
const TYPING_MS = 900;
const GAP_MS = 500;

const COMPARISON: { feature: string; values: Record<Channel, string> }[] = [
  { feature: "Your brand name and logo", values: { sms: "Sender ID only", rcs: "Yes, verified", whatsapp: "Yes, verified" } },
  { feature: "Images and buttons", values: { sms: "No", rcs: "Yes", whatsapp: "Yes" } },
  { feature: "Replies", values: { sms: "Limited", rcs: "Tap-to-reply chips", whatsapp: "Full two-way chat" } },
  { feature: "Works without internet", values: { sms: "Yes", rcs: "No", whatsapp: "No" } },
  { feature: "Reports", values: { sms: "Delivery", rcs: "Delivery and read", whatsapp: "Delivery and read" } },
  { feature: "Reaches", values: { sms: "Every mobile phone", rcs: "Phones that support RCS", whatsapp: "Customers on WhatsApp" } },
];

function TypingDots() {
  return (
    <div className="flex w-fit gap-1 rounded-2xl bg-white px-3.5 py-3 shadow-sm" aria-hidden="true">
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="typing-dot size-1.5 rounded-full bg-muted/60" style={{ animationDelay: `${dot * 160}ms` }} />
      ))}
    </div>
  );
}

/**
 * One example message (an appointment reminder) shown on SMS, RCS and WhatsApp in the
 * same phone, typing out as it plays, with a comparison of the three channels below.
 */
export function MessagePhone({ initial }: { initial: Channel }) {
  const [channel, setChannel] = useState<Channel>(initial);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Start playing when the phone scrolls into view.
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Play the steps for the current channel: typing, then the next message.
  useEffect(() => {
    if (!started) return;
    const total = STEPS[channel];
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.push(
        setTimeout(() => {
          setTyping(false);
          setShown(total);
        }, 0),
      );
      return () => timers.forEach(clearTimeout);
    }
    timers.push(setTimeout(() => setShown(0), 0));
    let at = 200;
    for (let step = 1; step <= total; step += 1) {
      timers.push(setTimeout(() => setTyping(true), at));
      at += TYPING_MS;
      timers.push(
        setTimeout(() => {
          setTyping(false);
          setShown(step);
        }, at),
      );
      at += GAP_MS;
    }
    return () => timers.forEach(clearTimeout);
  }, [channel, started]);

  return (
    <div ref={rootRef} className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-14">
      <div className="mx-auto w-full max-w-[22rem]">
        <div role="group" aria-label="Choose a channel" className="mb-5 grid grid-cols-3 rounded-full border border-line bg-page p-1">
          {CHANNELS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={channel === item.id}
              className={`rounded-full py-2 text-[0.9375rem] font-semibold transition-colors ${
                channel === item.id ? "bg-brand-strong text-white" : "text-muted hover:text-text"
              }`}
              onClick={() => setChannel(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Phone */}
        <div className="rounded-[2.6rem] bg-text p-2.5 shadow-[0_30px_60px_-30px_rgb(12_38_92/0.55)]">
          <div className="flex h-[30rem] flex-col overflow-hidden rounded-[2.1rem] bg-[#edf2f9]">
            <PhoneHeader channel={channel} />
            <div className="flex flex-1 flex-col gap-2.5 overflow-hidden p-3.5" aria-live="polite">
              {channel === "sms" ? <SmsThread shown={shown} /> : null}
              {channel === "rcs" ? <RcsThread shown={shown} /> : null}
              {channel === "whatsapp" ? <WhatsAppThread shown={shown} /> : null}
              {typing ? <TypingDots /> : null}
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-sm text-muted">Example message. Your business name appears here.</p>
      </div>

      <div>
        <h3 className="heading">The same reminder, three ways</h3>
        <p className="mt-2 text-muted">Tap a channel above the phone to see the difference.</p>
        <div className="card mt-6 overflow-x-auto p-0">
          <table className="w-full min-w-[34rem] text-left text-[0.9375rem]">
            <thead>
              <tr className="border-b border-line bg-soft">
                <th scope="col" className="px-4 py-3 font-semibold">
                  <span className="sr-only">Feature</span>
                </th>
                {CHANNELS.map((item) => (
                  <th
                    key={item.id}
                    scope="col"
                    className={`px-4 py-3 font-semibold transition-colors ${channel === item.id ? "bg-tint text-brand-deep" : ""}`}
                  >
                    {item.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.feature} className="border-b border-line last:border-b-0">
                  <th scope="row" className="px-4 py-3 font-medium">
                    {row.feature}
                  </th>
                  {CHANNELS.map((item) => (
                    <td
                      key={item.id}
                      className={`px-4 py-3 text-muted transition-colors ${channel === item.id ? "bg-tint/60 font-medium text-text" : ""}`}
                    >
                      {row.values[item.id]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PhoneHeader({ channel }: { channel: Channel }) {
  if (channel === "sms") {
    return (
      <div className="border-b border-black/5 bg-white px-4 py-3 text-center">
        <p className="text-xs text-muted">Text message</p>
        <p className="font-semibold">AD-YOURBZ</p>
      </div>
    );
  }
  const whatsapp = channel === "whatsapp";
  return (
    <div className={`flex items-center gap-3 px-4 py-3 ${whatsapp ? "bg-[#075e54] text-white" : "border-b border-black/5 bg-white"}`}>
      <span className={`grid size-9 place-items-center rounded-full font-display font-bold ${whatsapp ? "bg-white/20" : "bg-tint text-brand-strong"}`}>
        YB
      </span>
      <span className="leading-tight">
        <span className="flex items-center gap-1 font-semibold">
          Your Business
          <span className={`grid size-4 place-items-center rounded-full ${whatsapp ? "bg-[#25d366]" : "bg-brand"} text-white`}>
            <Check className="size-3" />
          </span>
        </span>
        <span className={`text-xs ${whatsapp ? "text-white/75" : "text-muted"}`}>Verified business</span>
      </span>
    </div>
  );
}

function Bubble({ children, outgoing = false }: { children: React.ReactNode; outgoing?: boolean }) {
  return (
    <div
      className={`message-in max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.9375rem] leading-snug shadow-sm ${
        outgoing ? "self-end bg-[#d9fdd3]" : "bg-white"
      }`}
    >
      {children}
    </div>
  );
}

function SmsThread({ shown }: { shown: number }) {
  return shown >= 1 ? (
    <Bubble>
      Dear customer, your appointment is confirmed for Saturday, 10:30 AM. Call 98XXXXXX10 to change. -Your Business
    </Bubble>
  ) : null;
}

function RcsThread({ shown }: { shown: number }) {
  return (
    <>
      {shown >= 1 ? (
        <div className="message-in w-[88%] overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="grid h-24 place-items-center bg-[linear-gradient(135deg,var(--color-tint),#bfe6ff)] text-brand-strong">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18M9 15l2 2 4-4" />
            </svg>
          </div>
          <div className="p-3.5">
            <p className="font-semibold">Appointment confirmed</p>
            <p className="mt-0.5 text-sm text-muted">Saturday, 10:30 AM</p>
          </div>
          <div className="grid grid-cols-2 border-t border-black/5 text-sm font-semibold text-brand-strong">
            <span className="py-2.5 text-center">Reschedule</span>
            <span className="border-l border-black/5 py-2.5 text-center">Directions</span>
          </div>
        </div>
      ) : null}
      {shown >= 2 ? (
        <div className="message-in flex gap-2">
          {["Thanks!", "Call us"].map((chip) => (
            <span key={chip} className="rounded-full border border-brand/40 bg-white px-3 py-1.5 text-sm font-medium text-brand-strong">
              {chip}
            </span>
          ))}
        </div>
      ) : null}
    </>
  );
}

function WhatsAppThread({ shown }: { shown: number }) {
  return (
    <>
      {shown >= 1 ? (
        <div className="message-in w-[88%] overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="p-3.5 text-[0.9375rem] leading-snug">
            <p className="font-semibold">Appointment reminder</p>
            <p className="mt-1">Hi Priya, your appointment is on Saturday at 10:30 AM. Please confirm.</p>
          </div>
          <div className="grid grid-cols-2 border-t border-black/5 text-sm font-semibold text-[#027eb5]">
            <span className="py-2.5 text-center">Confirm</span>
            <span className="border-l border-black/5 py-2.5 text-center">Reschedule</span>
          </div>
        </div>
      ) : null}
      {shown >= 2 ? <Bubble outgoing>Confirm</Bubble> : null}
      {shown >= 3 ? <Bubble>Thank you, Priya. See you on Saturday. Reply here if you need anything.</Bubble> : null}
    </>
  );
}
