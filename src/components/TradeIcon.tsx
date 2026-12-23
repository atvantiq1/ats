import type { VerticalSlug } from "@/content/types";

/** Icon outlines on a 24px grid, shared by the icon component and the hero graphic. */
export const TRADE_ICON_PATHS: Record<VerticalSlug, string[]> = {
  // A message bubble.
  digital: ["M4 5h16v11H9l-5 4z", "M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"],
  // Two server units.
  it: ["M4 4h16v6H4z", "M4 14h16v6H4z", "M7.5 7h.01M7.5 17h.01", "M11 7h5.5M11 17h5.5"],
  // A mast with signal arcs.
  telecom: [
    "M12 8v13",
    "M8.5 21L12 8l3.5 13",
    "M9.6 16.5h4.8",
    "M8.2 5.2a5.4 5.4 0 0 1 7.6 0",
    "M5.6 2.8a9 9 0 0 1 12.8 0",
  ],
};

export function TradeIcon({ slug, className }: { slug: VerticalSlug; className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {TRADE_ICON_PATHS[slug].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** A tick used in service point lists. */
export function Check({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  );
}
