import { laptops, type Laptop } from "@/content/laptops";
import { site } from "@/content/site";
import { verticals } from "@/content/verticals";
import {
  VERTICAL_SLUGS,
  type ServiceEntry,
  type SiteContent,
  type Vertical,
  type VerticalSlug,
} from "@/content/types";

/**
 * Content access layer.
 *
 * Every function is async so that replacing the local data files with an
 * admin panel (Sanity, Payload, Firebase or a custom one) changes this file
 * only, not the pages.
 */

export async function getSite(): Promise<SiteContent> {
  return site;
}

export async function getVerticals(): Promise<Vertical[]> {
  return verticals;
}

export function isVerticalSlug(value: string): value is VerticalSlug {
  return (VERTICAL_SLUGS as readonly string[]).includes(value);
}

export async function getVertical(slug: string): Promise<Vertical | undefined> {
  return verticals.find((vertical) => vertical.slug === slug);
}

/** Path of a service's own page. */
export function servicePath(vertical: VerticalSlug, service: string): string {
  return `/${vertical}/${service}`;
}

/** Every service across the three trades, in trade order, each with a link to its own page. */
export async function getAllServices(): Promise<ServiceEntry[]> {
  const all = await getVerticals();
  return all.flatMap((vertical) =>
    vertical.sectors.map((sector) => ({
      ...sector,
      vertical: vertical.slug,
      verticalName: vertical.name,
      href: servicePath(vertical.slug, sector.slug),
    })),
  );
}

/** One service with its trade, or undefined when either slug is unknown. */
export async function getService(
  verticalSlug: string,
  serviceSlug: string,
): Promise<{ vertical: Vertical; service: ServiceEntry } | undefined> {
  const vertical = await getVertical(verticalSlug);
  const sector = vertical?.sectors.find((item) => item.slug === serviceSlug);
  if (!vertical || !sector) return undefined;
  return {
    vertical,
    service: {
      ...sector,
      vertical: vertical.slug,
      verticalName: vertical.name,
      href: servicePath(vertical.slug, sector.slug),
    },
  };
}

/** The page that lists every laptop we rent and sell. */
export const LAPTOPS_PATH = "/it/laptops";

/** Laptops shown on the rental and refurbished pages and on the full laptop list. */
export async function getLaptops(): Promise<Laptop[]> {
  return laptops;
}
