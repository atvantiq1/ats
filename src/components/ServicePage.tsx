import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Check } from "@/components/TradeIcon";
import { ServiceTool } from "@/components/tools/ServiceTool";
import { images, serviceImage, tradeImage } from "@/content/images";
import type { VerticalSlug } from "@/content/types";
import { getService, getSite } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

/** How many other services of the same area a service page suggests. */
const RELATED_COUNT = 6;

const DEFAULT_PRICING_NOTE = "The price depends on exactly what you need. Tell us, and we'll send you a quote.";

const STEPS = [
  { title: "Tell us what you need", text: "Call us, or send the short form above.", icon: ["M4 5h16v11H9l-5 4z"] },
  { title: "Get a quote", text: "We confirm the details and send you a plan and a price.", icon: ["M7 3h7l4 4v14H7z", "M14 3v4h4", "M10 12h5M10 16h5"] },
  { title: "We supply and set up", text: "Our team delivers, installs and tests everything at your site.", icon: ["M14.5 6.5a4 4 0 0 0-5.4 5L3.5 17v3.5H7l5.5-5.6a4 4 0 0 0 5-5.4l-2.6 2.6-2.4-.6-.6-2.4z"] },
  { title: "We stay on for support", text: "Call us any time after handover, or add a yearly maintenance contract.", icon: ["M4 13a8 8 0 0 1 16 0", "M4 13v4a2 2 0 0 0 2 2h1v-6H4", "M20 13v4a2 2 0 0 1-2 2h-1v-6h3"] },
];

/**
 * One service on a page of its own, laid out so a visitor in a hurry can act at once:
 * what it is, a photo and a short quote form in the first screen, every detail below.
 */
export async function ServicePage({ vertical: verticalSlug, service: serviceSlug }: { vertical: VerticalSlug; service: string }) {
  const [found, site] = await Promise.all([getService(verticalSlug, serviceSlug), getSite()]);
  if (!found) notFound();
  const { vertical, service } = found;

  const photo = images[serviceImage[service.slug] ?? tradeImage[verticalSlug]];
  const prices = service.prices ?? [];
  // The next few services in the area's order, wrapping round, so each page links onward to
  // different neighbours and the list stays short; "All … services" links to the rest.
  const position = vertical.sectors.findIndex((sector) => sector.slug === service.slug);
  const related = [...vertical.sectors.slice(position + 1), ...vertical.sectors.slice(0, position)].slice(0, RELATED_COUNT);
  const fallback = { phone: site.phone, email: site.email };
  const crumbs = [
    { name: "Home", path: "/" },
    { name: vertical.name, path: `/${vertical.slug}` },
    { name: service.shortTitle ?? service.title, path: service.href },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
      <JsonLd
        data={serviceJsonLd(site, {
          name: service.title,
          description: service.summary,
          path: service.href,
          category: `${vertical.name} services`,
        })}
      />
      {service.faqs.length > 0 ? <JsonLd data={faqJsonLd(service.faqs)} /> : null}

      <section className="bg-[radial-gradient(ellipse_at_top_left,var(--color-tint),transparent_60%)]">
        <div className="wrap grid grid-cols-1 items-start gap-x-12 gap-y-10 pb-14 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pb-20 lg:pt-10">
          <div>
            <Breadcrumbs crumbs={crumbs} />
            <h1 className="display mt-6 !text-[clamp(2.1rem,4.6vw,3.6rem)]">{service.headline}</h1>
            <p className="lead mt-5">{service.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.phone.href} className="btn btn-primary">
                {/* On the narrowest phones "now:" is dropped so the number fits on one line. */}
                Call<span className="hidden min-[360px]:inline"> now:</span> {site.phone.display}
              </a>
              <a href="#quote" className="btn btn-outline">
                Get a quote <Arrow />
              </a>
            </div>
          </div>

          <div className="relative">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              priority
              sizes="(min-width: 1024px) 38rem, 92vw"
              className="aspect-[16/10] w-full rounded-[1.75rem] object-cover shadow-[0_30px_60px_-30px_rgb(12_38_92/0.45)]"
            />
            <div id="quote" data-quote-form className="card relative z-10 mx-3 -mt-16 scroll-mt-28 p-6 shadow-(--shadow-lift) sm:mx-6 sm:p-7">
              <h2 className="heading">Get a quote for {service.title}</h2>
              <p className="mb-5 mt-1.5 text-[0.9375rem] text-muted">
                Leave your name and number, and we&apos;ll call you back with a plan and a price.
              </p>
              <EnquiryForm compact fixedService={service.title} idPrefix="quote" submitLabel="Request a call back" fallback={fallback} />
            </div>
          </div>
        </div>
      </section>

      <ServiceTool service={service.slug} fallback={fallback} />

      <section className="section" aria-labelledby="included-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="included-title" className="title">
              What you get with <span className="accent">{service.title}</span>
            </h2>
            <p className="lead">Need something that is not listed? Just ask.</p>
          </div>
          <ul className="grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {service.points.map((point) => (
              <li key={point} data-reveal-item className="card flex gap-3 p-5">
                <span className="icon-tile size-8 rounded-full">
                  <Check className="size-4" />
                </span>
                <span className="pt-1">{point}</span>
              </li>
            ))}
          </ul>

          {service.requirements && service.requirements.length > 0 ? (
            <div className="mt-10 rounded-[1.25rem] border border-line bg-soft p-6 sm:p-8">
              <h3 className="heading">What we need from you</h3>
              <ul className="mt-4 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
                {service.requirements.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2.5 size-1.5 flex-none rounded-full bg-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-navy py-14 text-white lg:py-16" aria-labelledby="price-title">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 id="price-title" className="title text-white">
              Pricing
            </h2>
            {prices.length > 0 ? (
              <>
                <table className="mt-6 w-full max-w-xl text-left">
                  <caption className="sr-only">{service.title} pricing</caption>
                  <tbody>
                    {prices.map((row) => (
                      <tr key={row.label} className="border-b border-white/15">
                        <th scope="row" className="py-3 pr-6 font-normal text-white/80">
                          {row.label}
                        </th>
                        <td className="py-3 pl-4 min-[360px]:whitespace-nowrap text-right font-semibold tabular-nums">{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {service.pricingNote ? <p className="mt-4 max-w-[62ch] text-white/80">{service.pricingNote}</p> : null}
              </>
            ) : (
              <p className="mt-3 max-w-[62ch] text-lg text-white/85">{service.pricingNote ?? DEFAULT_PRICING_NOTE}</p>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#quote" className="btn btn-sky">
              Ask for a rate <Arrow />
            </a>
            <a href={site.phone.href} className="btn btn-on-navy">
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="steps-title" className="title">How it works</h2>
          </div>
          <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
            <span
              className="absolute left-6 top-6 hidden h-0.5 w-[calc(100%-3rem)] bg-[linear-gradient(90deg,var(--color-brand),var(--color-sky))] md:block"
              aria-hidden="true"
            />
            {STEPS.map((step) => (
              <li key={step.title} data-reveal-item className="relative flex gap-4 md:block">
                <span className="relative grid size-12 flex-none place-items-center rounded-full bg-brand-strong text-white ring-8 ring-page">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {step.icon.map((d) => (
                      <path key={d} d={d} />
                    ))}
                  </svg>
                </span>
                <span className="block md:mt-5">
                  <span className="block font-display text-lg font-semibold">{step.title}</span>
                  <span className="mt-1 block text-[0.9375rem] text-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {service.faqs.length > 0 ? (
        <section className="section border-t border-line" aria-labelledby="faq-title">
          <div className="wrap grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="section-head mb-0">
              <h2 id="faq-title" className="title">Questions people ask</h2>
              <p className="lead">
                Something else? Call{" "}
                <a href={site.phone.href} className="link-quiet font-semibold text-brand-strong">
                  {site.phone.display}
                </a>
                .
              </p>
            </div>
            <div className="grid gap-3">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="faq card shadow-none">
                  <summary>
                    {faq.question}
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M10 4v12M4 10h12" />
                    </svg>
                  </summary>
                  <p className="px-[1.35rem] pb-5 text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="section bg-soft" aria-labelledby="related-title">
          <div className="wrap">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-title" className="title">More {vertical.name} services</h2>
              <Link href={`/${vertical.slug}`} className="text-link">
                All {vertical.name} services <Arrow />
              </Link>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((sector) => (
                <li key={sector.slug} data-reveal-item>
                  <Link href={`/${vertical.slug}/${sector.slug}`} className="card card-link group flex h-full flex-col p-6">
                    <span className="font-display text-lg font-semibold">{sector.title}</span>
                    <span className="mt-1.5 text-[0.9375rem] text-muted">{sector.blurb}</span>
                    <span className="text-link mt-auto pt-4 text-sm">
                      View details <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
