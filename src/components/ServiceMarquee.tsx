import Link from "next/link";
import type { ServiceEntry } from "@/content/types";

/** A slow, endless strip of every service; hovering pauses it, and each name is a link. */
export function ServiceMarquee({ services }: { services: ServiceEntry[] }) {
  const track = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {services.map((service) => (
        <li key={service.href}>
          <Link
            href={service.href}
            tabIndex={hidden ? -1 : undefined}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-page px-4 py-2 text-[0.9375rem] font-medium transition-colors hover:border-brand hover:text-brand-strong"
          >
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            {service.shortTitle ?? service.title}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <nav aria-label="All services" className="marquee py-1">
      {track(false)}
      {track(true)}
    </nav>
  );
}
