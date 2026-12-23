import type { SiteContent } from "@/content/types";

/** A Google Maps search link for the office address, used wherever the address is shown. */
export function mapsSearchUrl(site: Pick<SiteContent, "name" | "address">): string {
  const query = [site.name, ...site.address.lines, site.address.locality, site.address.region].join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
