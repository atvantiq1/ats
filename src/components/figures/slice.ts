import type { CSSProperties } from "react";

/**
 * The share of a drawing's scroll travel during which one part is set in place.
 * Values are percentages of the drawing's pass through the viewport.
 */
export function slice(from: number, to: number): CSSProperties {
  return { "--from": `cover ${from}%`, "--to": `cover ${to}%` } as CSSProperties;
}
