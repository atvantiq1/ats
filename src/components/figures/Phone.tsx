import { slice } from "./slice";

/** A phone receiving a conversation: plain text, a rich card with buttons, then a reply. */
export function Phone({ className }: { className?: string }) {
  return (
    <svg
      className={`build ${className ?? ""}`}
      viewBox="0 0 240 580"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="square"
      role="img"
      aria-label="Line drawing of a phone showing a text message, a rich card with buttons and a reply"
    >
      <path d="M34 20H206V560H34Z" />
      <path d="M100 44H140M96 536H144" />

      <g className="build-part" style={slice(10, 22)}>
        <path d="M52 84H164V138H68L52 152Z" />
        <path d="M66 104H148M66 120H126" />
      </g>

      <g className="build-part" style={slice(20, 34)}>
        <path d="M52 176H188V330H52Z" />
        <path d="M52 250H188" />
        <path d="M70 232L98 204L122 226L142 210L170 236" />
        <path d="M64 268H150" />
        <rect x="64" y="288" width="52" height="26" fill="currentColor" />
        <path d="M124 288H176V314H124Z" />
      </g>

      <g className="build-part" style={slice(32, 44)}>
        <path d="M76 356H188V410L172 396H76Z" fill="currentColor" />
      </g>

      <g className="build-part" style={slice(42, 54)}>
        <path d="M52 470H188V504H52Z" />
        <path d="M64 487H130" />
        <path d="M160 487H176M170 480L177 487L170 494" />
      </g>
    </svg>
  );
}
