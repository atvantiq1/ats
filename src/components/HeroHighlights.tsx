import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { heroHighlights } from "@/content/home";
import { images } from "@/content/images";
import type { ServiceEntry } from "@/content/types";

/** The lead services as three picture cards that open their own pages. */
export function HeroHighlights({ services }: { services: ServiceEntry[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3" aria-label="Most requested services">
      {heroHighlights.map((highlight) => {
        const service = services.find((entry) => entry.slug === highlight.service);
        if (!service) return null;
        return (
          <li key={highlight.service}>
            <Link href={service.href} className="card card-link group flex h-full items-center gap-4 p-3 pr-5">
              <Image
                src={images[highlight.image].src}
                alt=""
                width={images[highlight.image].width}
                height={images[highlight.image].height}
                sizes="7rem"
                className="size-20 flex-none rounded-xl object-cover lg:size-24"
              />
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-bold leading-tight tracking-tight group-hover:text-brand-strong">
                  {highlight.title}
                </span>
                <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">{highlight.text}</span>
              </span>
              <Arrow className="size-5 flex-none text-brand-strong md:max-lg:hidden" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
