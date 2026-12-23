import Link from "next/link";
import { Arrow } from "@/components/Arrow";

interface ClientsProps {
  /** Customer names, set as text wordmarks until logo files are supplied. */
  names: string[];
}

/** Turns a list into a second, differently ordered row so the two strips never line up. */
function offsetOrder(names: string[]): string[] {
  const middle = Math.ceil(names.length / 2);
  return [...names.slice(middle), ...names.slice(0, middle)].reverse();
}

function NameStrip({ names, reverse, hidden }: { names: string[]; reverse?: boolean; hidden?: boolean }) {
  const track = (duplicate: boolean) => (
    <ul className="marquee-track" aria-hidden={duplicate || hidden || undefined}>
      {names.map((name) => (
        <li
          key={name}
          className="flex h-16 items-center whitespace-nowrap rounded-2xl border border-line bg-page px-6 font-display text-lg font-bold tracking-tight text-text/70 sm:h-24 sm:px-10 sm:text-2xl"
        >
          {name}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee marquee-slow ${reverse ? "marquee-reverse" : ""} ${hidden ? "marquee-echo" : ""}`}>
      {track(false)}
      {track(true)}
    </div>
  );
}

/**
 * Customers the client named in the company profile, shown as two strips moving in
 * opposite directions, with an invitation to become the next one.
 */
export function Clients({ names }: ClientsProps) {
  if (names.length === 0) return null;

  return (
    <section className="section overflow-hidden" aria-labelledby="clients-title">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div className="section-head mb-0">
          <h2 id="clients-title" className="title">
            Teams that already <span className="accent">count on us.</span>
          </h2>
          <p className="lead">
            Businesses we work with on messaging, IT and telecom. Yours could be next.
          </p>
        </div>
        <Link href="/contact" className="btn btn-outline">
          Become our next client <Arrow />
        </Link>
      </div>

      <div className="mt-12 grid gap-4" role="group" aria-label="Our customers">
        <NameStrip names={names} />
        <NameStrip names={offsetOrder(names)} reverse hidden />
      </div>

    </section>
  );
}
