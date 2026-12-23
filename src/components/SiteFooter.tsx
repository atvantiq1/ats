import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "@/components/Arrow";
import { FooterCtaCopy, FooterCtaGate } from "@/components/FooterCta";
import { LogoMark } from "@/components/Logo";
import { mapsSearchUrl } from "@/lib/contact";
import { getAllServices, getSite, getVerticals } from "@/lib/content";

// Read once when the module loads, so rendering stays free of clock access.
const CURRENT_YEAR = new Date().getFullYear();

const CONTACT_ICONS = {
  phone: ["M5 3.5h3.6l1.8 4.6-2.3 1.6a11.5 11.5 0 0 0 5.7 5.7l1.6-2.3 4.6 1.8V19a1.5 1.5 0 0 1-1.5 1.5C10.1 20.5 3.5 13.9 3.5 5A1.5 1.5 0 0 1 5 3.5z"],
  chat: ["M4 5h16v11H9l-5 4z", "M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"],
  mail: ["M3.5 5.5h17v13h-17z", "M3.5 6.5l8.5 6.5 8.5-6.5"],
  pin: ["M12 21s-7-6.1-7-11.2a7 7 0 0 1 14 0C19 14.9 12 21 12 21z", "M12 12.3a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"],
} as const;

function ContactIcon({ name }: { name: keyof typeof CONTACT_ICONS }) {
  return (
    <span className="grid size-11 flex-none place-items-center rounded-xl bg-sky text-navy" aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" focusable="false">
        {CONTACT_ICONS[name].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}

function ContactTile({ href, icon, label, value, external }: { href: string; icon: keyof typeof CONTACT_ICONS; label: string; value: ReactNode; external?: boolean }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex h-full items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 transition-colors duration-300 hover:border-white/35 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
      >
        <ContactIcon name={icon} />
        <span className="min-w-0">
          <span className="block text-sm text-white/70">{label}</span>
          <span className="block break-words font-display text-lg font-bold leading-snug">{value}</span>
        </span>
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    </li>
  );
}

/** Rings radiating from one corner, a nod to signal and reach behind the closing call to action. */
function SignalRings() {
  return (
    <svg
      className="pointer-events-none absolute -right-48 -top-48 size-[30rem] text-white lg:-right-40 lg:-top-40 lg:size-[44rem]"
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {[60, 110, 160, 210].map((radius, index) => (
        <circle key={radius} cx="200" cy="200" r={radius} stroke="currentColor" strokeOpacity={0.12 - index * 0.022} strokeWidth="1.5" />
      ))}
    </svg>
  );
}

/** A closing call to action with direct contact routes, then every service linked by area. */
export async function SiteFooter() {
  const [site, verticals, services] = await Promise.all([getSite(), getVerticals(), getAllServices()]);

  return (
    <footer>
      <FooterCtaGate hiddenOn={["/contact"]}>
        <section className="relative overflow-hidden bg-navy text-white" aria-labelledby="footer-cta-title">
          <SignalRings />
          <div className="wrap relative grid gap-10 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:py-20">
            <div>
              <FooterCtaCopy
                fallback={{ title: "Need it quickly?", text: "Tell us what you need, and we'll reply with a plan and a price." }}
                byPath={Object.fromEntries(verticals.map((vertical) => [`/${vertical.slug}`, vertical.closing]))}
              />
              <Link href="/contact" className="btn btn-sky mt-8">
                Send an enquiry <Arrow />
              </Link>
            </div>

            <ul className="grid gap-3 lg:max-w-md lg:justify-self-end lg:w-full">
              <ContactTile href={site.phone.href} icon="phone" label="Call us" value={site.phone.display} />
              {site.whatsapp ? (
                <ContactTile href={site.whatsapp.href} icon="chat" label="WhatsApp us" value={site.whatsapp.display} external />
              ) : null}
              <ContactTile href={`mailto:${site.email}`} icon="mail" label="Email us" value={site.email} />
              <ContactTile
                href={mapsSearchUrl(site)}
                icon="pin"
                label="Visit our office"
                value={`${site.address.lines.at(-1) ?? ""}, ${site.address.locality}`}
                external
              />
            </ul>
          </div>
        </section>
      </FooterCtaGate>

      <div className="overflow-hidden bg-soft">
        <div className="wrap grid gap-12 pb-12 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-brand-strong">
              <LogoMark />
              <span className="font-display text-lg font-bold tracking-tight text-text">{site.name}</span>
            </Link>
            <p className="mt-6 font-display text-2xl font-bold tracking-tight text-brand-strong">{site.tagline}</p>
            <p className="mt-3 max-w-[36ch] text-[0.9375rem] text-muted">{site.description}</p>
            <address className="mt-6 text-[0.9375rem] not-italic leading-relaxed text-muted">
              {site.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block">
                {site.address.locality}, {site.address.region}
              </span>
            </address>
            {site.hours ? <p className="mt-3 text-[0.9375rem] text-muted">{site.hours.display}</p> : null}
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {verticals.map((vertical) => (
              <nav key={vertical.slug} aria-labelledby={`footer-${vertical.slug}`}>
                <h2 id={`footer-${vertical.slug}`} className="font-display text-base font-bold">
                  <Link href={`/${vertical.slug}`} className="hover:text-brand-strong">
                    {vertical.name}
                  </Link>
                </h2>
                <ul className="mt-4 grid gap-2.5 text-[0.9375rem] text-muted">
                  {services
                    .filter((service) => service.vertical === vertical.slug)
                    .map((service) => (
                      <li key={service.href}>
                        <Link href={service.href} className="transition-colors hover:text-brand-strong">
                          {service.shortTitle ?? service.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>
            ))}

            <nav aria-labelledby="footer-company">
              <h2 id="footer-company" className="font-display text-base font-bold">
                Company
              </h2>
              <ul className="mt-4 grid gap-2.5 text-[0.9375rem] text-muted">
                <li>
                  <Link href="/about" className="transition-colors hover:text-brand-strong">About us</Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-brand-strong">Contact</Link>
                </li>
                {verticals.map((vertical) => (
                  <li key={vertical.slug}>
                    <Link href={`/${vertical.slug}`} className="transition-colors hover:text-brand-strong">
                      All {vertical.name} services
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <p
          className="wrap select-none whitespace-nowrap font-display text-[clamp(3rem,12vw,11rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-brand/10"
          aria-hidden="true"
        >
          {site.shortName}
        </p>

        <div className="border-t border-line bg-soft">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-sm text-muted">
            <p>
              © {CURRENT_YEAR} {site.name}. All rights reserved.
            </p>
            {site.social?.length ? (
              <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Follow us">
                {site.social.map((profile) => (
                  <li key={profile.href}>
                    <a href={profile.href} target="_blank" rel="noopener noreferrer" className="font-medium transition-colors hover:text-brand-strong">
                      {profile.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <a href="#top" className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-brand-strong">
              Back to top
              <Arrow className="-rotate-90" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
