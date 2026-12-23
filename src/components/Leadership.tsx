import Image from "next/image";
import type { Leader } from "@/content/types";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");
}

function Portrait({ leader }: { leader: Leader }) {
  if (leader.photo) {
    return (
      <Image
        src={leader.photo}
        alt={`${leader.name}, ${leader.role}`}
        width={96}
        height={96}
        className="size-20 rounded-2xl object-cover"
      />
    );
  }
  return (
    <span
      className="grid size-20 place-items-center rounded-2xl bg-tint font-display text-2xl font-bold tracking-tight text-brand-strong"
      aria-hidden="true"
    >
      {initials(leader.name)}
    </span>
  );
}

/** The people who run the company. Renders nothing until at least one leader is listed. */
export function Leadership({ leaders }: { leaders: Leader[] }) {
  if (leaders.length === 0) return null;

  return (
    <section className="section" aria-labelledby="leadership-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="leadership-title" className="title">
            The people <span className="accent">behind the work</span>
          </h2>
          <p className="lead">Experience from large IT, telecom and industrial organisations, brought to every client.</p>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {leaders.map((leader) => (
            <li key={leader.name} className="card flex flex-col p-7">
              <Portrait leader={leader} />
              <h3 className="heading mt-6">{leader.name}</h3>
              <p className="mt-1 font-medium text-brand-strong">{leader.role}</p>
              {leader.bio ? <p className="mt-4 text-[0.9375rem] text-muted">{leader.bio}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
