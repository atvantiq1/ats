import type { SiteContent } from "./types";

export const site: SiteContent = {
  name: "Aarav Telecom Solutions",
  shortName: "Aarav Telecom",
  tagline: "We do what we commit.",
  description:
    "Business messaging, office IT and telecom tower engineering from one vendor. Based in Kharar, Punjab, serving businesses across India.",
  url: "https://aaravtelecom.in",
  phone: { display: "+91 78893 63199", href: "tel:+917889363199" },
  email: "support@aaravtelecom.in",
  address: {
    lines: ["#71, 1st Floor, opposite McDonald's", "Sukh Enclave"],
    locality: "Kharar",
    region: "Punjab",
    country: "India",
  },
  founded: 2024,
  teamSize: "10–12",
  areaServed: { display: "All of India", phrase: "all of India", country: "India" },
  hours: {
    display: "Monday to Saturday, 10:00 AM to 6:30 PM",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "18:30",
  },
  whatsapp: { display: "+91 78893 63199", href: "https://wa.me/917889363199" },
  profile:
    "Aarav Telecom Solutions was founded in 2024 in Kharar, Punjab, and works with businesses across India. We cover three areas: digital communication, office IT and telecom tower engineering. One team handles all three, so you deal with a single vendor.",
  vision: "To be the first priority of our customers, wherever they are.",
  mission:
    "To add value for every client with quality Telecom and IT services, planned around cost optimisation.",
  approach: [
    {
      title: "Supply",
      text: "Hardware, software licences and messaging platforms, sourced and delivered by us.",
    },
    {
      title: "Set up",
      text: "Installed, configured and tested at your site by our team.",
    },
    {
      title: "Support",
      text: "We stay on after handover, on call or under a yearly maintenance contract.",
    },
  ],
  // As confirmed by the client on 18 December 2026.
  clients: ["Sark Infra", "ONS Mettle", "Atvantiq", "RN Global", "Yellowstone Xperiences", "Vision Enterprises"],
  leadership: [
    {
      name: "Sahil Sachar",
      role: "Chief Executive Officer",
      bio: "18 years in the IT industry, with organisations including Infosys, HCL, Redington and leading telecom companies.",
    },
    { name: "Karan Sharma", role: "Chief Operating Officer" },
    {
      name: "Rashmi Sachar",
      role: "Head of HR",
      bio: "15 years leading HR and administration, with organisations including Orane International and Hyundai.",
    },
  ],
};
