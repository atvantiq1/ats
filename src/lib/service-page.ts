import type { Metadata } from "next";
import { site } from "@/content/site";
import type { VerticalSlug } from "@/content/types";
import { verticals } from "@/content/verticals";
import { getService, servicePath } from "@/lib/content";

/** Search engines show about 155 characters of a description; keep the whole line inside that. */
const DESCRIPTION_LIMIT = 155;

/** Every service slug of a trade, so each service page is built ahead of time. */
export function serviceParams(vertical: VerticalSlug): { service: string }[] {
  const trade = verticals.find((item) => item.slug === vertical);
  return (trade?.sectors ?? []).map((sector) => ({ service: sector.slug }));
}

function shorten(text: string, limit: number): string {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "")}…`;
}

const callToAction = () => ` Call ${site.phone.display} for a quote.`;

/** A search description: the given text, trimmed so the call to action always fits. */
export function descriptionWithCall(text: string): string {
  const call = callToAction();
  return `${shorten(text, DESCRIPTION_LIMIT - call.length)}${call}`;
}

/** A search description listing whole items, ending in "and more" when they do not all fit. */
export function listDescriptionWithCall(items: string[]): string {
  const call = callToAction();
  const room = DESCRIPTION_LIMIT - call.length;
  const all = `${items.join(", ")}.`;
  if (all.length <= room) return `${all}${call}`;
  const suffix = " and more.";
  const kept: string[] = [];
  for (const item of items) {
    if ([...kept, item].join(", ").length + suffix.length > room) break;
    kept.push(item);
  }
  return `${kept.join(", ")}${suffix}${call}`;
}

/** Search title and description: what the service is, where we are, and how to reach us. */
export async function serviceMetadata(vertical: VerticalSlug, slug: string): Promise<Metadata> {
  const found = await getService(vertical, slug);
  if (!found) return {};
  const { service } = found;
  const title = `${service.title} in ${site.address.locality}`;
  const description = descriptionWithCall(service.summary);
  const path = servicePath(vertical, slug);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}
