"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export interface CtaCopy {
  title: string;
  text: string;
}

/**
 * Leaves out the closing call to action on pages that already are a contact page,
 * where repeating the same contact routes adds nothing.
 */
export function FooterCtaGate({ hiddenOn, children }: { hiddenOn: string[]; children: ReactNode }) {
  const pathname = usePathname();
  return hiddenOn.includes(pathname) ? null : children;
}

/**
 * The closing call to action's heading and line. It is the one closing call to action on every page,
 * so an area page speaks to its own visitors here instead of adding a second band just above it.
 */
export function FooterCtaCopy({ fallback, byPath }: { fallback: CtaCopy; byPath: Record<string, CtaCopy> }) {
  const pathname = usePathname();
  const copy = byPath[pathname] ?? fallback;

  return (
    <>
      <h2 id="footer-cta-title" className="title text-white">
        {copy.title} <span className="text-sky">Talk to us now.</span>
      </h2>
      <p className="mt-4 max-w-[46ch] text-lg text-white/85">{copy.text}</p>
    </>
  );
}
