import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { mapsSearchUrl } from "@/lib/contact";
import { getSite, getVerticals } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Call, WhatsApp, email or send an enquiry to Aarav Telecom Solutions for Digital, IT and Telecom work across India. Open Monday to Saturday.",
  path: "/contact",
});

export default async function ContactPage() {
  const [site, verticals] = await Promise.all([getSite(), getVerticals()]);

  const serviceGroups = verticals.map((vertical) => ({
    label: vertical.name,
    options: vertical.sectors.map((sector) => sector.title),
  }));

  return (
    <div className="wrap grid gap-x-14 gap-y-12 pb-20 pt-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:pb-28 lg:pt-20">
      <div>
        <h1 className="display max-w-[12ch]">Tell us what you need.</h1>
        <p className="lead mt-6">Call, email or send the form, and we&apos;ll reply with a plan and a price.</p>

        <dl className="mt-10 grid gap-4">
          <div className="card p-6">
            <dt className="text-sm text-muted">Phone</dt>
            <dd className="mt-1">
              <a href={site.phone.href} className="font-display text-2xl font-semibold hover:text-brand-strong">
                {site.phone.display}
              </a>
            </dd>
          </div>
          <div className="card p-6">
            <dt className="text-sm text-muted">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${site.email}`} className="break-all font-display text-xl font-semibold hover:text-brand-strong">
                {site.email}
              </a>
            </dd>
          </div>
          {site.whatsapp ? (
            <div className="card p-6">
              <dt className="text-sm text-muted">WhatsApp</dt>
              <dd className="mt-1">
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-xl font-semibold hover:text-brand-strong"
                >
                  {site.whatsapp.display}
                  <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
              </dd>
            </div>
          ) : null}
          <div className="card p-6">
            <dt className="text-sm text-muted">Office</dt>
            <dd className="mt-1">
              <address className="text-lg not-italic leading-snug">
                {site.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="block">
                  {site.address.locality}, {site.address.region}
                </span>
              </address>
              <a
                href={mapsSearchUrl(site)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mt-3"
              >
                Open in Google Maps
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
          {site.hours ? (
            <div className="card p-6">
              <dt className="text-sm text-muted">Working hours</dt>
              <dd className="mt-1 text-lg">{site.hours.display}</dd>
            </div>
          ) : null}
        </dl>
      </div>

      <section id="enquiry" data-quote-form aria-labelledby="form-title" className="card self-start scroll-mt-28 p-7 lg:p-10">
        <h2 id="form-title" className="heading mb-7">
          Send an enquiry
        </h2>
        <EnquiryForm serviceGroups={serviceGroups} idPrefix="contact" fallback={{ phone: site.phone, email: site.email }} />
      </section>
    </div>
  );
}
