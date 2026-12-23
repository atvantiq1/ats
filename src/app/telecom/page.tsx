import type { Metadata } from "next";
import { VerticalPage } from "@/components/VerticalPage";
import { site } from "@/content/site";
import { verticals } from "@/content/verticals";
import { listDescriptionWithCall } from "@/lib/service-page";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "telecom" as const;
const vertical = verticals.find((item) => item.slug === SLUG);
const title = vertical ? `${vertical.name} services in ${site.address.locality}, ${site.address.region}` : undefined;
const description = vertical
  ? listDescriptionWithCall(vertical.sectors.map((sector) => sector.shortTitle ?? sector.title))
  : undefined;

export const metadata: Metadata =
  title && description ? pageMetadata({ title, description, path: `/${SLUG}` }) : {};

export default function Page() {
  return <VerticalPage slug={SLUG} />;
}
