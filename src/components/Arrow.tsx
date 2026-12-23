/** The site's one arrow, drawn at a single stroke weight. */
export function Arrow({ className }: { className?: string }) {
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
      <path d="M3 10h13.5M11 4.5l5.5 5.5-5.5 5.5" />
    </svg>
  );
}
