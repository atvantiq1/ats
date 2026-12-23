import type { ImageKey } from "@/content/images";

/** The services the client wants visitors to see first, shown as cards under the hero. */
export interface HeroHighlight {
  /** Slug of the service page the card opens. */
  service: string;
  title: string;
  text: string;
  image: ImageKey;
}

export const heroHighlights: HeroHighlight[] = [
  {
    service: "it-rentals",
    title: "Laptops on rent",
    text: "From ₹1,500 a month, any quantity",
    image: "sceneRentals",
  },
  {
    service: "refurbished-laptops",
    title: "Refurbished laptops",
    text: "HP, Dell and Lenovo in A+ condition",
    image: "sceneRefurbished",
  },
  {
    service: "whatsapp-business-api",
    title: "WhatsApp Business API",
    text: "Offers, updates and replies at scale",
    image: "sceneWhatsapp",
  },
];
