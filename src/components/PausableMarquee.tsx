"use client";

import { useState, type ReactNode } from "react";

interface PausableMarqueeProps {
  /** Names the strip for screen readers, e.g. "Laptops". */
  label: string;
  className?: string;
  /** A short note shown under the strip, beside the pause button. */
  note?: ReactNode;
  children: ReactNode;
}

/**
 * A moving strip with a visible pause button, so visitors on touch screens (who cannot
 * hover to pause it) and anyone who finds motion distracting can stop it.
 */
export function PausableMarquee({ label, className = "", note, children }: PausableMarqueeProps) {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div role="region" aria-label={label} className={`marquee ${className}`} data-paused={paused || undefined}>
        {children}
      </div>
      <div className="wrap mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        {note ? <p className="text-sm text-muted">{note}</p> : <span />}
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="marquee-toggle inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-tint hover:text-brand-strong"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
            {paused ? (
              <path d="M6 3.8v12.4a.6.6 0 0 0 .9.5l9.6-6.2a.6.6 0 0 0 0-1L6.9 3.3a.6.6 0 0 0-.9.5z" />
            ) : (
              <path d="M5.5 3.5h3v13h-3zM11.5 3.5h3v13h-3z" />
            )}
          </svg>
          {paused ? "Play" : "Pause"} <span className="sr-only">{label.toLowerCase()} strip</span>
        </button>
      </div>
    </>
  );
}
