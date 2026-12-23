import Link from "next/link";
import { Approach } from "@/components/Approach";
import { Arrow } from "@/components/Arrow";
import { Clients } from "@/components/Clients";
import { HeroFilm } from "@/components/HeroFilm";
import { HeroHighlights } from "@/components/HeroHighlights";
import { Check } from "@/components/TradeIcon";
import { heroFilm } from "@/content/media";
import { ServiceMarquee } from "@/components/ServiceMarquee";
import { TradeCards } from "@/components/TradeCards";
import { getAllServices, getSite, getVerticals } from "@/lib/content";

export default async function HomePage() {
  const [site, verticals, services] = await Promise.all([
    getSite(),
    getVerticals(),
    getAllServices(),
  ]);

  return (
    <>
      <section className="bg-[radial-gradient(ellipse_at_top_left,var(--color-tint),transparent_55%),radial-gradient(ellipse_at_bottom_right,#e0f4ff,transparent_50%)]">
      <div className="wrap grid items-center gap-x-12 gap-y-10 pb-8 pt-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:pt-12">
        <div>
          <h1 className="display">
            We do what <span className="accent">we commit.</span>
          </h1>
          <p className="lead mt-6">
            Laptops on rent, refurbished laptops and WhatsApp messaging for businesses across India.
            The same team in Kharar, Punjab also handles your office IT and telecom tower engineering.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Send an enquiry <Arrow />
            </Link>
            <a href={site.phone.href} className="btn btn-outline">
              Call {site.phone.display}
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] font-medium">
            {[
              `One team for ${services.length} services`,
              `Based in ${site.address.locality}, serving ${site.areaServed.phrase}`,
              "Supply, setup and support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-4 text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <HeroFilm film={heroFilm} />
      </div>
      <div className="wrap pb-12">
        <HeroHighlights services={services} />
      </div>
      <div className="pb-10">
        <ServiceMarquee services={services} />
      </div>
      </section>

      <section className="section" aria-labelledby="trades-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="trades-title" className="title">
              Three areas of work, <span className="accent">one vendor.</span>
            </h2>
            <p className="lead">
              Open any service for full details, an instant planner and a quick quote form.
            </p>
          </div>
          <TradeCards verticals={verticals} />
        </div>
      </section>

      <Approach steps={site.approach} />

      <Clients names={site.clients} serviceCount={services.length} tradeCount={verticals.length} />
    </>
  );
}
