import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { MainNav, type NavTrade } from "@/components/MainNav";
import { getAllServices, getSite, getVerticals } from "@/lib/content";

/** Sticky header: brand, service drop-downs, phone and the primary action. */
export async function SiteHeader() {
  const [site, verticals, services] = await Promise.all([getSite(), getVerticals(), getAllServices()]);

  const trades: NavTrade[] = verticals.map((vertical) => ({
    slug: vertical.slug,
    name: vertical.name,
    intro: vertical.intro,
    services: services
      .filter((service) => service.vertical === vertical.slug)
      .map((service) => ({ title: service.shortTitle ?? service.title, blurb: service.blurb, href: service.href })),
  }));

  return (
    <header id="top" className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="wrap flex h-(--header-h) items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-brand-strong">
          <LogoMark />
          <span className="font-display text-base font-semibold tracking-tight text-text sm:text-lg">
            {site.name}
          </span>
        </Link>
        <MainNav trades={trades} phone={site.phone} />
      </div>
    </header>
  );
}
