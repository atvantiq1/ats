/**
 * Options shown in the interactive tools on service pages.
 * These are typical choices to help visitors describe what they need; they are not
 * stock lists or prices. Replace them with the client's real options when supplied.
 */

export interface RentalEquipment {
  id: string;
  label: string;
  options: { id: string; label: string; use: string }[];
}

export const rentalEquipment: RentalEquipment[] = [
  {
    id: "laptop",
    label: "Laptop",
    options: [
      { id: "i3", label: "Core i3 · 8 GB · 256 GB SSD", use: "Email, browsing, documents" },
      { id: "i5", label: "Core i5 · 16 GB · 512 GB SSD", use: "Office work and multitasking" },
      { id: "i7", label: "Core i7 · 16 GB · 512 GB SSD", use: "Development and design" },
    ],
  },
  {
    id: "desktop",
    label: "Desktop",
    options: [
      { id: "i3", label: "Core i3 · 8 GB · with monitor", use: "Front desk and data entry" },
      { id: "i5", label: "Core i5 · 16 GB · with monitor", use: "Office and call centre seats" },
      { id: "i7", label: "Core i7 · 16 GB · with monitor", use: "Heavier software" },
    ],
  },
  {
    id: "server",
    label: "Server",
    options: [
      { id: "tower", label: "Tower server", use: "Small office file and app server" },
      { id: "rack", label: "Rack server", use: "Server room or data centre" },
      { id: "custom", label: "Tell us the specification", use: "Custom CPU, memory and storage" },
    ],
  },
  {
    id: "printer",
    label: "Printer",
    options: [
      { id: "mono", label: "Black and white laser", use: "Everyday office printing" },
      { id: "multi", label: "Multifunction (print, scan, copy)", use: "Shared office use" },
    ],
  },
  {
    id: "gsm",
    label: "GSM gateway",
    options: [
      { id: "small", label: "Small (few SIM slots)", use: "Small calling team" },
      { id: "large", label: "Large (many SIM slots)", use: "Call centre floor" },
    ],
  },
];

export const rentalDurations = ["A few days", "1 month", "3 months", "6 months", "12 months or more"] as const;

/** Brands of refurbished laptops the client sells. */
export const refurbishedBrands = ["HP", "Dell", "Lenovo"] as const;

export const laptopUses = [
  { id: "student", label: "Student", spec: "Core i3 or i5 · 8 GB RAM · 256 GB SSD" },
  { id: "office", label: "Office work", spec: "Core i5 · 8 to 16 GB RAM · 256 to 512 GB SSD" },
  { id: "coding", label: "Coding", spec: "Core i5 or i7 · 16 GB RAM · 512 GB SSD" },
  { id: "design", label: "Design and editing", spec: "Core i7 · 16 GB RAM or more · 512 GB SSD · dedicated graphics if possible" },
] as const;

export const laptopBudgets = ["Under ₹20,000", "₹20,000 to ₹30,000", "Above ₹30,000"] as const;
export const laptopQuantities = ["1", "2 to 5", "6 or more"] as const;

export const conditionGrades = [
  {
    grade: "A++",
    stocked: true,
    body: "Like new: no scratches, dents or marks at all",
    screen: "Flawless: no marks, dead pixels or patches",
    battery: "Tested and holding a strong charge",
    keyboard: "Every key and the touchpad working, no visible wear",
  },
  {
    grade: "A+",
    stocked: true,
    body: "Looks close to new: no visible scratches or dents",
    screen: "No marks, dead pixels or patches",
    battery: "Tested and holding a good charge",
    keyboard: "Every key and the touchpad working",
  },
  {
    grade: "A",
    stocked: false,
    body: "Light marks visible up close",
    screen: "Clean, with very faint marks at most",
    battery: "Tested and usable",
    keyboard: "All keys working, light wear",
  },
  {
    grade: "B",
    stocked: false,
    body: "Clear signs of use",
    screen: "May have visible marks",
    battery: "May need replacing sooner",
    keyboard: "Working, with visible wear",
  },
] as const;
