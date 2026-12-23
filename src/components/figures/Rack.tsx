import { slice } from "./slice";

const UNITS = 6;
const UNIT_HEIGHT = 56;
const UNIT_GAP = 14;
const FLOOR_Y = 540;
const CABINET_TOP = 60;
const CABINET_BOTTOM = 512;

/** A server rack filled from the floor up, one unit at a time. */
export function Rack({ className }: { className?: string }) {
  return (
    <svg
      className={`build ${className ?? ""}`}
      viewBox="0 0 240 580"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="square"
      role="img"
      aria-label="Line drawing of a server rack with six units and a wireless signal above it"
    >
      <path d={`M8 ${FLOOR_Y}H232`} strokeWidth="5" />
      <path d={`M40 ${CABINET_TOP}H200V${CABINET_BOTTOM}H40Z`} />
      <path d={`M60 ${CABINET_BOTTOM}V${FLOOR_Y}M180 ${CABINET_BOTTOM}V${FLOOR_Y}`} />

      {Array.from({ length: UNITS }, (_, index) => {
        const y = CABINET_BOTTOM - UNIT_GAP - UNIT_HEIGHT - index * (UNIT_HEIGHT + UNIT_GAP);
        const mid = y + UNIT_HEIGHT / 2;
        return (
          <g key={y} className="build-part" style={slice(10 + index * 5, 20 + index * 5)}>
            <path d={`M56 ${y}H184V${y + UNIT_HEIGHT}H56Z`} />
            <rect x="68" y={mid - 6} width="12" height="12" fill="currentColor" />
            <rect x="88" y={mid - 6} width="12" height="12" />
            <path d={`M120 ${mid - 8}H172M120 ${mid}H172M120 ${mid + 8}H172`} />
          </g>
        );
      })}

      <g className="build-part" style={slice(44, 56)}>
        <path d={`M120 ${CABINET_TOP}V34`} />
        <path d="M104 30a16 16 0 0 1 32 0M92 30a28 28 0 0 1 56 0" />
      </g>
    </svg>
  );
}
