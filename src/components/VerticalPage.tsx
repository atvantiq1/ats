import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AreaExplorer } from "@/components/AreaExplorer";
import { Figure } from "@/components/figures/Figure";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Check } from "@/components/TradeIcon";
import { areaImage, images, serviceImage, tradeImage } from "@/content/images";
import type { VerticalSlug } from "@/content/types";
import { getSite, getVertical, servicePath } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";

/** One area of work: every service in it as a card that opens its own page. */
export async function VerticalPage({ slug }: { slug: VerticalSlug }) {
  const [vertical, site] = await Promise.all([getVertical(slug), getSite()]);
  if (!vertical) notFound();
  const { feature } = vertical;
  const services = vertical.sectors.map((sector) => ({
    slug: sector.slug,
    title: sector.title,
    shortTitle: sector.shortTitle ?? sector.title,
    summary: sector.summary,
    points: sector.points.slice(0, 3),
    href: servicePath(slug, sector.slug),
    image: images[serviceImage[sector.slug] ?? tradeImage[slug]],
  }));
  const crumbs = [
    { name: "Home", path: "/" },
    { name: vertical.name, path: `/${vertical.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />

      <AreaExplorer
        area={{ slug: vertical.slug, name: vertical.name }}
        cover={{ wide: images[tradeImage[slug]], tall: images[areaImage[slug]] }}
        services={services}
        intro={
          <>
            <Breadcrumbs crumbs={crumbs} />
            <h1 className="display mt-6 !text-[clamp(2.1rem,3.6vw,3.1rem)]">{vertical.headline}</h1>
            <p className="lead mt-5">{vertical.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Get a quote <Arrow />
              </Link>
              <a href={site.phone.href} className="btn btn-outline">
                Call {site.phone.display}
              </a>
            </div>
          </>
        }
      >
        <section className="pb-20 pt-14 lg:pb-28 lg:pt-20" aria-labelledby="services-title">
          <div className="section-head">
            <h2 id="services-title" className="title">
              Choose from our <span className="accent">{vertical.name}</span> services
            </h2>
            <p className="lead">Each service has its own page with full details, questions and a quick quote form.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {vertical.sectors.map((sector) => (
              <li key={sector.slug} data-reveal-item>
                <Link href={servicePath(slug, sector.slug)} className="card card-link group flex h-full flex-col p-6 lg:p-7">
                  <span className="icon-tile">
                    <ServiceIcon slug={sector.slug} />
                  </span>
                  <h3 className="heading mt-5">{sector.title}</h3>
                  <p className="mt-2 text-muted">{sector.summary}</p>
                  <ul className="mt-5 grid gap-2 text-[0.9375rem]">
                    {sector.points.slice(0, 3).map((point) => (
                      <li key={point} className="flex gap-2">
                        <Check className="mt-[0.15em] size-4 flex-none text-brand" />
                        <span className="line-clamp-2">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="text-link mt-auto pt-6">
                    View details and pricing <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </AreaExplorer>

      {feature ? (
        <section className="section bg-soft" aria-labelledby="feature-title">
          <div className="wrap grid items-center gap-x-16 gap-y-12 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
            <Figure kind={feature.figure} className="mx-auto w-full max-w-[12rem] text-brand-strong md:max-w-none" />
            <div>
              <h2 id="feature-title" className="title">{feature.title}</h2>
              <p className="lead mt-4">{feature.intro}</p>
              <ol className="mt-8 grid gap-3">
                {feature.items.map((item) => (
                  <li key={item.title} className="card p-5">
                    <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-muted">{item.text}</p>
                  </li>
                ))}
              </ol>
              {feature.outcomes && feature.outcomes.length > 0 ? (
                <>
                  <h3 className="mt-8 font-display font-semibold">{feature.outcomesTitle}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {feature.outcomes.map((outcome) => (
                      <li key={outcome} className="pill">
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {vertical.alsoOffered && vertical.alsoOffered.length > 0 ? (
        <section className="section" aria-labelledby="also-title">
          <div className="wrap">
            <h2 id="also-title" className="title">Also offered</h2>
            <p className="lead mt-3">Ask us about any of these.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {vertical.alsoOffered.map((item) => (
                <li key={item} className="card flex items-start gap-3 p-5 shadow-none">
                  <Check className="mt-[0.2em] flex-none text-brand" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section border-t border-line" aria-labelledby="closing-title">
        <div className="wrap grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 id="closing-title" className="title max-w-[20ch]">{vertical.closing.title}</h2>
            <p className="lead mt-4">{vertical.closing.text}</p>
          </div>
          <Link href="/contact" className="btn btn-primary w-fit">
            Send an enquiry <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
