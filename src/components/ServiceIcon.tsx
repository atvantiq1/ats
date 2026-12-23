import { SERVICE_ICON_PATHS } from "@/content/service-icons";

const FALLBACK_PATHS = ["M5 12h14M13 6l6 6-6 6"];

/** The line icon for one service, looked up by its slug. */
export function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {(SERVICE_ICON_PATHS[slug] ?? FALLBACK_PATHS).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
