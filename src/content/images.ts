import type { VerticalSlug } from "@/content/types";

/**
 * Pictures used on the site. The client asked for no people in them: show the product or service itself.
 * Photos are from Pexels (Pexels License: free for commercial use, no attribution required).
 * Scenes and collages are drawn by the scripts in `design/`. Replace with the client's own photos when supplied.
 */

export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the picture came from, kept for licence records. */
  source: string;
}

export const images = {
  rentals: {
    src: "/images/rentals.jpg",
    alt: "Laptops set up on desks in a training room",
    width: 1600,
    height: 1067,
    source: "https://www.pexels.com/photo/laptops-in-a-classroom-20432893/",
  },
  cctv: {
    src: "/images/cctv.jpg",
    alt: "A security camera mounted on a white wall",
    width: 1600,
    height: 1067,
    source: "https://www.pexels.com/photo/grey-bullet-camera-274895/",
  },
  networking: {
    src: "/images/networking.jpg",
    alt: "Network cables plugged into a switch in a server rack",
    width: 1600,
    height: 1065,
    source: "https://www.pexels.com/photo/cables-connected-on-server-2881229/",
  },
  telecom: {
    src: "/images/telecom.jpg",
    alt: "A telecom tower with antennas against a clear blue sky",
    width: 1600,
    height: 2400,
    source: "https://www.pexels.com/photo/telecommunications-tower-against-clear-blue-sky-39099935/",
  },
  // Scenes drawn by `node design/scenes/build.mjs`.
  sceneWhatsapp: {
    src: "/images/scene-whatsapp.jpg",
    alt: "A phone showing a WhatsApp chat: an offer is sent, ordered and confirmed",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneRcs: {
    src: "/images/scene-rcs.jpg",
    alt: "A phone showing a branded RCS message with a picture and reply buttons",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneSms: {
    src: "/images/scene-sms.jpg",
    alt: "A phone showing business text messages: an OTP, a sale and a payment alert",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneZoho: {
    src: "/images/scene-zoho.jpg",
    alt: "A laptop showing leads and sales on a board",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneAntivirus: {
    src: "/images/scene-antivirus.jpg",
    alt: "A laptop showing a security shield and the word Protected",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneDialler: {
    src: "/images/scene-dialler.jpg",
    alt: "A laptop showing a call in progress and a number pad",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneEmail: {
    src: "/images/scene-email.jpg",
    alt: "A laptop showing a business email inbox",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneApps: {
    src: "/images/scene-apps.jpg",
    alt: "A laptop showing code beside a finished app",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneErp: {
    src: "/images/scene-erp.jpg",
    alt: "A laptop showing business charts",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneRentals: {
    src: "/images/scene-rentals.jpg",
    alt: "Rows of open laptops ready to be rented",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneRefurbished: {
    src: "/images/scene-refurbished.jpg",
    alt: "A refurbished laptop with its screen, battery, keyboard and body checked, stamped A plus",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneWebsites: {
    src: "/images/scene-websites.jpg",
    alt: "A laptop showing a business website",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneSupport: {
    src: "/images/scene-support.jpg",
    alt: "A laptop showing a support desk with most requests solved",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  scenePlan: {
    src: "/images/scene-plan.jpg",
    alt: "A laptop showing an IT plan from review to support",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneBiometric: {
    src: "/images/scene-biometric.jpg",
    alt: "A biometric attendance machine showing a fingerprint reader and a marked attendance",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneAlarm: {
    src: "/images/scene-alarm.jpg",
    alt: "A security alarm keypad showing the system armed",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneOffice: {
    src: "/images/scene-office.jpg",
    alt: "A laptop showing an office layout with a server rack and connected desks",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneAmc: {
    src: "/images/scene-amc.jpg",
    alt: "A laptop with a maintenance spanner beside it",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  sceneBackup: {
    src: "/images/scene-backup.jpg",
    alt: "A laptop showing that all files are backed up",
    width: 1600,
    height: 1067,
    source: "design/scenes",
  },
  // Collages built from the pictures above by `node design/collages/build.mjs`.
  digitalWide: {
    src: "/images/collage-digital-wide.jpg",
    alt: "Our digital work at a glance: WhatsApp API chat, RCS, bulk SMS, dialler, email, antivirus, apps and ERP",
    width: 1600,
    height: 1000,
    source: "design/collages",
  },
  digitalTall: {
    src: "/images/collage-digital-tall.jpg",
    alt: "Our digital work at a glance: WhatsApp API chat, RCS, bulk SMS, dialler, email, antivirus, apps and ERP",
    width: 1200,
    height: 1400,
    source: "design/collages",
  },
  itWide: {
    src: "/images/collage-it-wide.jpg",
    alt: "Our IT work at a glance: laptops on rent, refurbished laptops, CCTV, office IT, biometric, firewall, Wi-Fi, websites and AMC",
    width: 1600,
    height: 1000,
    source: "design/collages",
  },
  itTall: {
    src: "/images/collage-it-tall.jpg",
    alt: "Our IT work at a glance: laptops on rent, refurbished laptops, CCTV, office IT, biometric, firewall and Wi-Fi",
    width: 1200,
    height: 1400,
    source: "design/collages",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** Which picture each service shows. */
export const serviceImage: Record<string, ImageKey> = {
  "whatsapp-business-api": "sceneWhatsapp",
  "rcs-messaging": "sceneRcs",
  "bulk-sms": "sceneSms",
  "it-rentals": "rentals",
  "refurbished-laptops": "sceneRefurbished",
  networking: "networking",
  firewall: "networking",
  "new-office-it-infra": "sceneOffice",
  "it-amc": "sceneAmc",
  cctv: "cctv",
  "security-alarm": "sceneAlarm",
  biometric: "sceneBiometric",
  zoho: "sceneZoho",
  antivirus: "sceneAntivirus",
  websites: "sceneWebsites",
  "call-centre-dialler": "sceneDialler",
  "cloud-email-solutions": "sceneEmail",
  "application-development": "sceneApps",
  "erp-solutions": "sceneErp",
  "data-security": "sceneBackup",
  "it-manpower": "sceneSupport",
  "it-consultancy": "scenePlan",
  tlva: "telecom",
  plva: "telecom",
  "soil-testing": "telecom",
  "structural-engineering": "telecom",
  "non-destructive-testing": "telecom",
};

/** The wide image on each area's home page card, and on its own page on smaller screens. */
export const tradeImage: Record<VerticalSlug, ImageKey> = {
  digital: "digitalWide",
  it: "itWide",
  telecom: "telecom",
};

/** The tall image at the top of each area's own page on large screens. */
export const areaImage: Record<VerticalSlug, ImageKey> = {
  digital: "digitalTall",
  it: "itTall",
  telecom: "telecom",
};
