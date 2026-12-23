import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { LaptopCardBody } from "@/components/LaptopCard";
import { LAPTOPS_PATH, getLaptops } from "@/lib/content";

const COPY = {
  rent: {
    title: (
      <>
        Laptops you can <span className="accent">rent</span>
      </>
    ),
    lead: "HP, Dell and Lenovo business laptops, for a day, a month or longer. Tap one for full details.",
  },
  buy: {
    title: (
      <>
        Refurbished laptops <span className="accent">in A+ condition</span>
      </>
    ),
    lead: "HP, Dell and Lenovo business laptops, tested before delivery. Tap one for full details.",
  },
} as const;

/** A slow, endless strip of laptop cards on the rental and refurbished pages; hovering pauses it. */
export async function LaptopMarquee({ offer }: { offer: keyof typeof COPY }) {
  const laptops = await getLaptops();
  const copy = COPY[offer];

  const track = (hidden: boolean) => (
    <ul className="marquee-track !gap-5 !pr-5 py-4" aria-hidden={hidden || undefined}>
      {laptops.map((laptop) => (
        <li key={laptop.slug} className="flex w-[17.5rem]">
          <Link
            href={`${LAPTOPS_PATH}#${laptop.slug}`}
            tabIndex={hidden ? -1 : undefined}
            className="card card-link flex w-full flex-col"
          >
            <LaptopCardBody laptop={laptop} imageSizes="17.5rem" />
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="section overflow-hidden" aria-labelledby="laptops-title">
      <div className="wrap">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="section-head mb-0">
            <h2 id="laptops-title" className="title">
              {copy.title}
            </h2>
            <p className="lead">{copy.lead}</p>
          </div>
          <Link href={LAPTOPS_PATH} className="btn btn-primary">
            See all {laptops.length} laptops <Arrow />
          </Link>
        </div>
      </div>
      <nav aria-label="Laptops" className="marquee marquee-slow">
        {track(false)}
        {track(true)}
      </nav>
      <p className="wrap mt-4 text-sm text-muted">
        Typical configurations. Stock changes, so we confirm the exact laptop and specification with your quote.
      </p>
    </section>
  );
}
