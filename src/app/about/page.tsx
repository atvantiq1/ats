import type { Metadata } from "next";
import { Approach } from "@/components/Approach";
import { Clients } from "@/components/Clients";
import { Leadership } from "@/components/Leadership";
import { WhatWeDo } from "@/components/WhatWeDo";
import { getAllServices, getSite, getVerticals } from "@/lib/content";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Aarav Telecom Solutions: founded in 2024, serving businesses across India. Our vision, mission, leadership, services and customers.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [site, verticals, services] = await Promise.all([getSite(), getVerticals(), getAllServices()]);

  return (
    <>
      <section className="wrap pb-16 pt-12 lg:pb-20 lg:pt-16">
        <h1 className="display max-w-[14ch]">{site.tagline}</h1>
        <p className="lead mt-6">{site.profile}</p>
        <dl className="mt-10 grid max-w-3xl gap-6 border-t border-line pt-8 sm:grid-cols-3">
          {[
            { term: "Founded", value: String(site.founded) },
            { term: "Team", value: `${site.teamSize} people` },
            { term: "We serve", value: site.areaServed.display },
          ].map((fact) => (
            <div key={fact.term}>
              <dt className="text-sm text-muted">{fact.term}</dt>
              <dd className="mt-1 font-display text-2xl font-bold tracking-tight text-brand-strong">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap grid gap-5 pb-20 md:grid-cols-2 lg:pb-28" aria-label="Vision and mission">
        {[
          { term: "Our vision", statement: site.vision },
          { term: "Our mission", statement: site.mission },
        ].map((row) => (
          <article key={row.term} className="card p-8 lg:p-10">
            <h2 className="font-display text-lg font-semibold text-brand-strong">{row.term}</h2>
            <p className="heading mt-4">
              {row.statement}
            </p>
          </article>
        ))}
      </section>

      <WhatWeDo verticals={verticals} services={services} />

      <Approach steps={site.approach} />

      <Leadership leaders={site.leadership} />

      <Clients names={site.clients} serviceCount={services.length} tradeCount={verticals.length} />
    </>
  );
}
