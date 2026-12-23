import type { FigureKind } from "@/content/types";
import { Phone } from "./Phone";
import { Rack } from "./Rack";
import { Tower } from "./Tower";

const FIGURES: Record<FigureKind, (props: { className?: string }) => React.ReactNode> = {
  phone: Phone,
  rack: Rack,
  tower: Tower,
};

/** Picks a trade's drawing by the key stored with its content. */
export function Figure({ kind, className }: { kind: FigureKind; className?: string }) {
  const Drawing = FIGURES[kind];
  return <Drawing className={className} />;
}
