/**
 * Content model for the site.
 *
 * Pages never import the data files directly; they go through `@/lib/content`.
 * When an admin panel is added, only that access layer changes.
 */

export const VERTICAL_SLUGS = ["digital", "it", "telecom"] as const;
export type VerticalSlug = (typeof VERTICAL_SLUGS)[number];

export interface PriceRow {
  label: string;
  price: string;
}

export interface Faq {
  question: string;
  answer: string;
}

/** One service. Listed on its trade page and described on a page of its own. */
export interface Sector {
  slug: string;
  title: string;
  /** Short name used where space is tight (menus, cards, form options). */
  shortTitle?: string;
  /** A few words describing the service, shown under its name in menus. */
  blurb: string;
  /** The service page's main heading, phrased the way people search for it. */
  headline: string;
  summary: string;
  points: string[];
  /** Optional price rows. When absent the page shows a "rates on request" line. */
  prices?: PriceRow[];
  /** Common questions, shown on the service page and given to search engines. */
  faqs: Faq[];
  /** What the customer needs to provide, kept apart from what is included. */
  requirements?: string[];
  /** What the price depends on, in a sentence. A general line is used when absent. */
  pricingNote?: string;
}

export type FigureKind = "phone" | "rack" | "tower";

/** A coloured band on a trade page: a drawing beside a short ordered explanation. */
export interface Feature {
  figure: FigureKind;
  title: string;
  intro: string;
  items: { title: string; text: string }[];
  outcomesTitle?: string;
  outcomes?: string[];
}

export interface Vertical {
  slug: VerticalSlug;
  name: string;
  /** Page headline. */
  headline: string;
  intro: string;
  sectors: Sector[];
  /** Secondary services listed without detail. */
  alsoOffered?: string[];
  feature?: Feature;
  closing: {
    title: string;
    text: string;
  };
}

/** A service together with the trade it belongs to and the page that describes it. */
export interface ServiceEntry extends Sector {
  vertical: VerticalSlug;
  verticalName: string;
  href: string;
}

export interface Leader {
  name: string;
  role: string;
  bio?: string;
  /** Path under /public. Initials are shown until a photo is supplied. */
  photo?: string;
}

/** Opening hours, shown to visitors and given to search engines. Times are 24-hour "HH:MM". */
export interface OpeningHours {
  display: string;
  days: ("Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday")[];
  opens: string;
  closes: string;
}

export interface SiteContent {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  phone: { display: string; href: string };
  email: string;
  address: { lines: string[]; locality: string; region: string; country: string };
  /** Year the company was founded. */
  founded: number;
  /** Team size as shown to visitors, for example "10–12". */
  teamSize: string;
  /** Where the company works: a heading form ("All of India") and an in-sentence form ("businesses across India"). */
  areaServed: { display: string; phrase: string; country: string };
  /** Shown only when supplied. */
  hours?: OpeningHours;
  whatsapp?: { display: string; href: string };
  /** Official social profiles. Shown in the footer and given to search engines, only when supplied. */
  social?: { label: string; href: string }[];
  profile: string;
  vision: string;
  mission: string;
  approach: { title: string; text: string }[];
  clients: string[];
  leadership: Leader[];
}
