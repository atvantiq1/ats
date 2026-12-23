import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { TradeIcon } from "@/components/TradeIcon";
import type { ServiceEntry, Vertical } from "@/content/types";

interface WhatWeDoProps {
  verticals: Vertical[];
  services: ServiceEntry[];
}

/**
 * Every service the company offers, grouped by area, each linked to its own page.
 * Built from the same content as the menus, so a new service appears here automatically.
 */
export function WhatWeDo({ verticals, services }: WhatWeDoProps) {
  if (services.length === 0) return null;

  return (
    <section className="section bg-soft" aria-labelledby="what-we-do-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="what-we-do-title" className="title">
            What <span className="accent">we do</span>
          </h2>
          <p className="lead">
            {services.length} services across {verticals.length} areas. Each one has a page of its own with the details,
            common questions and a quick quote form.
          </p>
        </div>

        <div className="card divide-y divide-line p-0">
          {verticals.map((vertical) => {
            const items = services.filter((service) => service.vertical === vertical.slug);
            if (items.length === 0) return null;
            const headingId = `what-we-do-${vertical.slug}`;
            return (
              <article
                key={vertical.slug}
                className="grid gap-6 p-7 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-12 lg:p-10"
                aria-labelledby={headingId}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <TradeIcon slug={vertical.slug} className="icon-tile size-11 p-2.5" />
                    <h3 id={headingId} className="heading">
                      {vertical.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-[0.9375rem] text-muted">{vertical.intro}</p>
                  <Link href={`/${vertical.slug}`} className="text-link mt-5 text-sm">
                    All {vertical.name} services <Arrow />
                  </Link>
                </div>
                <ul className="grid content-start gap-x-6 sm:grid-cols-2 xl:grid-cols-3">
                  {items.map((service) => (
                    <li key={service.href} className="border-b border-line/70">
                      <Link
                        href={service.href}
                        className="group flex items-center justify-between gap-3 py-3.5 font-medium transition-colors hover:text-brand-strong"
                      >
                        <span>{service.title}</span>
                        <Arrow className="flex-none text-brand transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
