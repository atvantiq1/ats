/**
 * Laptops shown on the rental and refurbished laptop pages and on /it/laptops.
 *
 * These are business models commonly available for rent and as refurbished stock, with a
 * typical configuration for each. They are not a live stock list and carry no prices.
 * Replace them with the client's real stock when supplied.
 * Pictures are drawn by `design/laptops/build.mjs` into public/images/laptop-<slug>.jpg.
 */

export const LAPTOP_BRANDS = ["HP", "Dell", "Lenovo"] as const;
export type LaptopBrand = (typeof LAPTOP_BRANDS)[number];

/** Matches the uses offered in the laptop finder on the refurbished laptops page. */
export const LAPTOP_USES = [
  { id: "student", label: "Students" },
  { id: "office", label: "Office work" },
  { id: "coding", label: "Coding" },
  { id: "design", label: "Design and editing" },
] as const;
export type LaptopUse = (typeof LAPTOP_USES)[number]["id"];

export interface Laptop {
  slug: string;
  brand: LaptopBrand;
  model: string;
  processor: string;
  memory: string;
  storage: string;
  screen: string;
  /** Present only when the model has a graphics card of its own. */
  graphics?: string;
  use: LaptopUse;
}

export const LAPTOP_IMAGE_SIZE = { width: 1200, height: 840 } as const;

export const laptopImageSrc = (slug: string) => `/images/laptop-${slug}.jpg`;

export const laptops: Laptop[] = [
  { slug: "dell-latitude-5490", brand: "Dell", model: "Latitude 5490", processor: "Core i5, 8th gen", memory: "8 GB", storage: "256 GB SSD", screen: '14" Full HD', use: "office" },
  { slug: "hp-elitebook-840-g5", brand: "HP", model: "EliteBook 840 G5", processor: "Core i5, 8th gen", memory: "8 GB", storage: "256 GB SSD", screen: '14" Full HD', use: "office" },
  { slug: "lenovo-thinkpad-t480", brand: "Lenovo", model: "ThinkPad T480", processor: "Core i5, 8th gen", memory: "8 GB", storage: "256 GB SSD", screen: '14" Full HD', use: "office" },
  { slug: "dell-latitude-7490", brand: "Dell", model: "Latitude 7490", processor: "Core i7, 8th gen", memory: "16 GB", storage: "512 GB SSD", screen: '14" Full HD', use: "coding" },
  { slug: "hp-elitebook-840-g6", brand: "HP", model: "EliteBook 840 G6", processor: "Core i7, 8th gen", memory: "16 GB", storage: "512 GB SSD", screen: '14" Full HD', use: "coding" },
  { slug: "lenovo-thinkpad-t490", brand: "Lenovo", model: "ThinkPad T490", processor: "Core i7, 8th gen", memory: "16 GB", storage: "512 GB SSD", screen: '14" Full HD', use: "coding" },
  { slug: "dell-latitude-3410", brand: "Dell", model: "Latitude 3410", processor: "Core i3, 10th gen", memory: "8 GB", storage: "256 GB SSD", screen: '14" HD', use: "student" },
  { slug: "hp-probook-440-g7", brand: "HP", model: "ProBook 440 G7", processor: "Core i3, 10th gen", memory: "8 GB", storage: "256 GB SSD", screen: '14" HD', use: "student" },
  { slug: "lenovo-thinkpad-e14", brand: "Lenovo", model: "ThinkPad E14", processor: "Core i3, 10th gen", memory: "8 GB", storage: "256 GB SSD", screen: '14" Full HD', use: "student" },
  { slug: "dell-precision-3530", brand: "Dell", model: "Precision 3530", processor: "Core i7, 8th gen", memory: "16 GB", storage: "512 GB SSD", screen: '15.6" Full HD', graphics: "NVIDIA Quadro", use: "design" },
  { slug: "hp-zbook-15-g5", brand: "HP", model: "ZBook 15 G5", processor: "Core i7, 8th gen", memory: "16 GB", storage: "512 GB SSD", screen: '15.6" Full HD', graphics: "NVIDIA Quadro", use: "design" },
  { slug: "lenovo-thinkpad-p52", brand: "Lenovo", model: "ThinkPad P52", processor: "Core i7, 8th gen", memory: "16 GB", storage: "512 GB SSD", screen: '15.6" Full HD', graphics: "NVIDIA Quadro", use: "design" },
];
