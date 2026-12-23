import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { serviceMetadata, serviceParams } from "@/lib/service-page";

const VERTICAL = "digital" as const;

// Every service page is fully prerendered from generateStaticParams, and the whole page
// depends on the slug. Allowing a blocking navigation keeps the complete content in the
// static HTML (better for search and no-JS readers) instead of streaming it behind a
// Suspense fallback. The route still ships as static HTML.
export const instant = false;

export function generateStaticParams() {
  return serviceParams(VERTICAL);
}

export async function generateMetadata(props: PageProps<"/digital/[service]">): Promise<Metadata> {
  const { service } = await props.params;
  return serviceMetadata(VERTICAL, service);
}

export default async function Page(props: PageProps<"/digital/[service]">) {
  const { service } = await props.params;
  return <ServicePage vertical={VERTICAL} service={service} />;
}
