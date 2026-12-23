"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Arrow } from "@/components/Arrow";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Check, TradeIcon } from "@/components/TradeIcon";
import type { SiteImage } from "@/content/images";
import type { VerticalSlug } from "@/content/types";

export interface ExplorerService {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  points: string[];
  href: string;
  image: SiteImage;
}

/** The rail previews services from this width up; below it the rail is a plain strip of links. */
const RAIL_QUERY = "(min-width: 64rem)";
const TALL_STAGE_QUERY = "(min-width: 80rem)";

function StageCover({ wide, tall }: { wide: SiteImage; tall: SiteImage }) {
  const tallProps = getImageProps({ src: tall.src, alt: tall.alt, width: tall.width, height: tall.height, sizes: "28rem" }).props;
  const wideProps = getImageProps({ src: wide.src, alt: wide.alt, width: wide.width, height: wide.height, sizes: "92vw" }).props;
  return (
    <picture>
      <source media={TALL_STAGE_QUERY} srcSet={tallProps.srcSet} sizes={tallProps.sizes} />
      <img {...wideProps} alt={wide.alt} loading="eager" fetchPriority="high" className="size-full object-cover" />
    </picture>
  );
}

interface AreaExplorerProps {
  area: { slug: VerticalSlug; name: string };
  /** Shown on the stage until the visitor points at a service: tall beside the headline, wide below it. */
  cover: { wide: SiteImage; tall: SiteImage };
  services: ExplorerService[];
  intro: ReactNode;
  children: ReactNode;
}

/**
 * The top of an area page. Desktop: a rail on the left lists the area's services and stays
 * in view; pointing at (or tabbing to) one previews it on the stage beside the headline.
 * Phones: the rail becomes a strip of links that scrolls sideways.
 */
export function AreaExplorer({ area, cover, services, intro, children }: AreaExplorerProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? undefined : services[activeIndex];

  return (
    <div className="bg-[radial-gradient(70rem_40rem_at_top_right,var(--color-tint),transparent_70%)]">
      <div
        className="lg:mx-auto lg:grid lg:max-w-[80rem] lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-x-11 lg:px-(--gutter)"
        onPointerLeave={() => setActiveIndex(null)}
      >
        <nav
          aria-label={`${area.name} services`}
          className="rail z-30 max-lg:sticky max-lg:top-(--header-h) lg:sticky lg:top-[calc(var(--header-h)+1.25rem)] lg:mt-6 lg:max-h-[calc(100svh-var(--header-h)-2.5rem)] lg:self-start lg:overflow-y-auto lg:overscroll-contain lg:rounded-[1.75rem] lg:p-4"
        >
          <p className="hidden items-center gap-3 px-1.5 pb-4 pt-1 font-display text-lg font-semibold lg:flex">
            <TradeIcon slug={area.slug} className="size-6 text-sky" />
            {area.name} services
          </p>
          <div className="relative">
            <span className="rail-cable max-lg:hidden" aria-hidden="true" />
            <span
              className="rail-plate max-lg:hidden"
              data-shown={activeIndex !== null}
              style={{ "--rail-index": activeIndex ?? 0 } as CSSProperties}
              aria-hidden="true"
            />
            <ul className="flex gap-2 overflow-x-auto px-(--gutter) py-3 [scrollbar-width:none] lg:block lg:overflow-visible lg:p-0">
              {services.map((service, index) => (
                <li key={service.slug} className="flex-none">
                  <Link
                    href={service.href}
                    className="rail-link"
                    data-active={index === activeIndex}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setActiveIndex(index);
                    }}
                    onFocus={() => {
                      if (window.matchMedia(RAIL_QUERY).matches) setActiveIndex(index);
                    }}
                  >
                    <span className="rail-node">
                      <ServiceIcon slug={service.slug} className="size-[1.15rem]" />
                    </span>
                    {service.shortTitle}
                    <Arrow className="rail-arrow size-4 max-lg:hidden" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="px-(--gutter) lg:px-0">
          <div className="grid items-center gap-x-10 gap-y-10 pt-6 lg:pt-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]">
            <div>{intro}</div>
            <div className="card aspect-[16/10] overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgb(12_38_92/0.45)] xl:aspect-[6/7]">
              {active ? (
                <div key={active.slug} className="stage-in flex h-full xl:flex-col">
                  <div className="relative min-h-0 bg-tint max-xl:w-2/5 xl:flex-1">
                    <Image src={active.image.src} alt="" fill sizes="(min-width: 1280px) 30rem, 92vw" className="object-cover" />
                    <span className="icon-tile absolute bottom-5 left-5 bg-brand-strong xl:-bottom-6 xl:left-6 text-white shadow-(--shadow-lift)">
                      <ServiceIcon slug={active.slug} />
                    </span>
                  </div>
                  <div className="flex-1 self-center p-6 xl:flex-none xl:self-stretch xl:pt-9">
                    <p className="heading">{active.title}</p>
                    <ul className="mt-3 grid gap-1.5 text-[0.9375rem]">
                      {active.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <Check className="mt-[0.15em] size-4 flex-none text-brand" />
                          <span className="line-clamp-1">{point}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={active.href} className="text-link mt-4">
                      Open {active.shortTitle} <Arrow />
                    </Link>
                  </div>
                </div>
              ) : (
                <StageCover {...cover} />
              )}
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
