import type { Metadata } from "next";
import { site } from "@/content/site";

/** The share card drawn by app/opengraph-image.tsx. */
export const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}: Digital, IT and Telecom services in ${site.address.locality}`,
} as const;

/**
 * A page's search and share metadata. Next.js replaces a parent's `openGraph` and `twitter`
 * objects whole rather than merging them, so every page that sets its own title and description
 * gets the full set here: share image, site name, locale and address included.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const shareTitle = `${title} | ${site.shortName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: shareTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [SHARE_IMAGE] },
  };
}
