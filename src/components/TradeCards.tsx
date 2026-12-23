import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { TradeIcon } from "@/components/TradeIcon";
import { images, tradeImage } from "@/content/images";
import type { Vertical } from "@/content/types";
import { servicePath } from "@/lib/content";

/** The three areas of work, each with a picture of its work and its services as direct links. */
export function TradeCards({ verticals }: { verticals: Vertical[] }) {
  return (
    <ul className="grid items-start gap-6 lg:grid-cols-3">
      {verticals.map((vertical) => {
        const photo = images[tradeImage[vertical.slug]];
        return (
          <li key={vertical.slug} data-reveal-item className="card group flex flex-col overflow-hidden">
            <Link href={`/${vertical.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden">
              <Image
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 26rem, 92vw"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </Link>
            <div className="flex flex-1 flex-col p-7">
              <h3 className="heading">
                <Link href={`/${vertical.slug}`} className="flex items-center gap-3 hover:text-brand-strong">
                  <TradeIcon slug={vertical.slug} className="icon-tile size-11 p-2.5" />
                  {vertical.name}
                </Link>
              </h3>
              <p className="mt-4 text-muted">{vertical.intro}</p>
              <ul className="mt-5 grid gap-1" aria-label={`${vertical.name} services`}>
                {vertical.sectors.map((sector) => (
                  <li key={sector.slug}>
                    <Link
                      href={servicePath(vertical.slug, sector.slug)}
                      className="group/link flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 -mx-2 font-medium transition-colors hover:bg-soft hover:text-brand-strong"
                    >
                      {sector.title}
                      <Arrow className="size-4 text-brand opacity-0 transition-opacity group-hover/link:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/${vertical.slug}`} className="text-link mt-auto pt-6">
                All {vertical.name} services <Arrow />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
