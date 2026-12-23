"use client";

import { useState, useSyncExternalStore } from "react";
import { Arrow } from "@/components/Arrow";
import { EnquiryForm } from "@/components/EnquiryForm";
import { LaptopCardBody } from "@/components/LaptopCard";
import { ChoiceChips } from "@/components/tools/ChoiceChips";
import { LAPTOP_BRANDS, LAPTOP_USES, type Laptop, type LaptopBrand, type LaptopUse } from "@/content/laptops";

const ALL = "all";
const BRAND_OPTIONS = [{ value: ALL, label: "All brands" }, ...LAPTOP_BRANDS.map((brand) => ({ value: brand, label: brand }))] as const;
const USE_OPTIONS = [{ value: ALL, label: "Any use" }, ...LAPTOP_USES.map((use) => ({ value: use.id, label: use.label }))] as const;

/** The two services a laptop enquiry can be for, as named in the service list. */
const ENQUIRY_SERVICES = { label: "Laptops", options: ["IT Rentals", "Refurbished Laptops"] };

// The laptop named in the address (#slug), so a card picked in a strip elsewhere stands out here.
const subscribeToHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const readHash = () => decodeURIComponent(window.location.hash.slice(1));
const noHashOnServer = () => "";

interface LaptopCatalogueProps {
  laptops: Laptop[];
  fallback: { phone: { display: string; href: string }; email: string };
}

/** Every laptop, filterable by brand and use, with a quote form that already knows the chosen laptop. */
export function LaptopCatalogue({ laptops, fallback }: LaptopCatalogueProps) {
  const [brand, setBrand] = useState<LaptopBrand | typeof ALL>(ALL);
  const [use, setUse] = useState<LaptopUse | typeof ALL>(ALL);
  const [chosen, setChosen] = useState<Laptop | null>(null);
  const linked = useSyncExternalStore(subscribeToHash, readHash, noHashOnServer);

  const shown = laptops.filter((laptop) => (brand === ALL || laptop.brand === brand) && (use === ALL || laptop.use === use));

  function ask(laptop: Laptop) {
    setChosen(laptop);
    const form = document.getElementById("laptop-quote");
    form?.scrollIntoView({ behavior: "smooth", block: "start" });
    // Move focus with the scroll, so keyboard and screen reader users land on the form too.
    form?.querySelector<HTMLInputElement>("input[name='name']")?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="grid gap-5 rounded-[1.25rem] border border-line bg-soft p-5 sm:p-6 lg:grid-cols-[auto_1fr] lg:gap-10">
        <ChoiceChips label="Brand" options={BRAND_OPTIONS} value={brand} onChange={setBrand} />
        <ChoiceChips label="Good for" options={USE_OPTIONS} value={use} onChange={setUse} />
      </div>

      <p className="mt-6 text-sm text-muted" role="status">
        Showing {shown.length} of {laptops.length} laptops
      </p>

      {shown.length > 0 ? (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((laptop) => (
            <li
              key={laptop.slug}
              id={laptop.slug}
              className={`card flex scroll-mt-28 flex-col ${linked === laptop.slug ? "border-brand-strong shadow-[0_0_0_2px_var(--color-brand-strong)]" : ""}`}
            >
              <LaptopCardBody laptop={laptop} headingLevel="h2" imageSizes="(min-width: 1280px) 18rem, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" />
              <div className="px-5 pb-5">
                <button type="button" className="btn btn-outline btn-sm w-full justify-center" onClick={() => ask(laptop)}>
                  Ask about this laptop <Arrow />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-[1.25rem] border border-dashed border-line p-8 text-center">
          <p className="font-semibold">No laptop matches both choices.</p>
          <button
            type="button"
            className="text-link mt-2"
            onClick={() => {
              setBrand(ALL);
              setUse(ALL);
            }}
          >
            Show all laptops
          </button>
        </div>
      )}

      <p className="mt-6 max-w-[70ch] text-sm text-muted">
        Typical configurations. Stock changes, so we confirm the exact laptop and specification with your quote. Need a
        model or specification not shown here? Ask us.
      </p>

      <section id="laptop-quote" data-quote-form className="mt-14 scroll-mt-28 lg:mt-20" aria-labelledby="laptop-quote-title">
        <div className="card grid gap-8 p-6 shadow-(--shadow-lift) sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
          <div>
            <h2 id="laptop-quote-title" className="title">
              Rent or buy a <span className="accent">laptop</span>
            </h2>
            <p className="lead mt-3">
              Leave your name and number. Choose rent or buy, and tell us how many and for how long. We&apos;ll call you back with
              what is in stock and a price.
            </p>
            {chosen ? (
              <p className="mt-5 flex flex-wrap items-center gap-2">
                <span className="pill">
                  {chosen.brand} {chosen.model}
                </span>
                <button type="button" className="text-sm text-muted underline underline-offset-4 hover:text-text" onClick={() => setChosen(null)}>
                  Remove
                </button>
              </p>
            ) : null}
          </div>
          <EnquiryForm
            serviceGroups={[ENQUIRY_SERVICES]}
            idPrefix="laptop"
            submitLabel="Request a call back"
            extraMessage={chosen ? `Laptop: ${chosen.brand} ${chosen.model}` : undefined}
            fallback={fallback}
          />
        </div>
      </section>
    </>
  );
}
