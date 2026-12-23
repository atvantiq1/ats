import Image from "next/image";
import { LAPTOP_IMAGE_SIZE, LAPTOP_USES, laptopImageSrc, type Laptop } from "@/content/laptops";

const useLabel = (use: Laptop["use"]) => LAPTOP_USES.find((item) => item.id === use)?.label ?? use;

/** The specification rows a laptop card lists, in reading order. */
export function laptopSpecs(laptop: Laptop): { term: string; value: string }[] {
  return [
    { term: "Processor", value: laptop.processor },
    { term: "Memory", value: laptop.memory },
    { term: "Storage", value: laptop.storage },
    { term: "Screen", value: laptop.screen },
    ...(laptop.graphics ? [{ term: "Graphics", value: laptop.graphics }] : []),
  ];
}

interface LaptopCardBodyProps {
  laptop: Laptop;
  /** Heading level of the model name, to fit the page's outline. */
  headingLevel?: "h2" | "h3";
  /** Pictures in a moving strip are small; on the full page they are larger. */
  imageSizes: string;
}

/** Picture, name and specification of one laptop. The surrounding element supplies the card and any link. */
export function LaptopCardBody({ laptop, headingLevel: Heading = "h3", imageSizes }: LaptopCardBodyProps) {
  return (
    <>
      <Image
        src={laptopImageSrc(laptop.slug)}
        alt={`${laptop.brand} ${laptop.model} laptop`}
        width={LAPTOP_IMAGE_SIZE.width}
        height={LAPTOP_IMAGE_SIZE.height}
        sizes={imageSizes}
        className="aspect-[10/7] w-full rounded-t-[calc(var(--radius-card)-1px)] object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-semibold text-brand-strong">{laptop.brand}</p>
        <Heading className="font-display text-lg font-semibold leading-snug">{laptop.model}</Heading>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[0.9375rem]">
          {laptopSpecs(laptop).map((spec) => (
            <div key={spec.term} className="contents">
              <dt className="text-muted">{spec.term}</dt>
              <dd className="font-medium">{spec.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          <span className="pill">Good for {useLabel(laptop.use).toLowerCase()}</span>
        </p>
      </div>
    </>
  );
}
