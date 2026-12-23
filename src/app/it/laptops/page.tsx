import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { LaptopCatalogue } from "@/components/LaptopCatalogue";
import { LAPTOPS_PATH, getLaptops, getSite } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Laptops for rent and sale",
  description:
    "HP, Dell and Lenovo business laptops on rent from ₹1,500 a month, or refurbished in A++ and A+ condition. Models for students, offices, coding and design.",
  path: LAPTOPS_PATH,
});

export default async function LaptopsPage() {
  const [site, laptops] = await Promise.all([getSite(), getLaptops()]);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "IT", path: "/it" },
    { name: "Laptops", path: LAPTOPS_PATH },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
      <section className="bg-[radial-gradient(ellipse_at_top_left,var(--color-tint),transparent_60%)]">
        <div className="wrap pb-10 pt-6 lg:pb-12 lg:pt-10">
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="display mt-6 max-w-[18ch] !text-[clamp(2.1rem,4.6vw,3.6rem)]">
            Laptops to <span className="accent">rent</span> or <span className="accent">buy</span>
          </h1>
          <p className="lead mt-5">
            HP, Dell and Lenovo business laptops. Rent from ₹1,500 a month, for a day, a month or longer, or buy
            refurbished in A++ or A+ condition, tested before delivery.
          </p>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/it/it-rentals" className="text-link">
              How laptop rental works
            </Link>
            <Link href="/it/refurbished-laptops" className="text-link">
              About our refurbished laptops
            </Link>
          </p>
        </div>
      </section>

      <div className="wrap pb-20 lg:pb-28">
        <LaptopCatalogue laptops={laptops} fallback={{ phone: site.phone, email: site.email }} />
      </div>
    </>
  );
}
