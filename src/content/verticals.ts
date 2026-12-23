import type { Vertical } from "./types";

/**
 * The three trades and their services, in the order they appear across the site.
 *
 * Writing rules for this file, so each page says a thing once:
 * - `summary` says what the service does for the customer. It does not list the points.
 * - Each `points` entry adds something the summary and the other points do not say. No prices here.
 * - Prices live only in `prices`. `pricingNote` says what the price depends on, nothing more.
 * - A FAQ is kept only when its answer adds something the page does not already say.
 */
export const verticals: Vertical[] = [
  {
    slug: "digital",
    name: "Digital",
    headline: "Reach your customers where they already read.",
    intro:
      "Business messaging on WhatsApp, RCS and SMS, plus call centre diallers, email and cloud tools, antivirus, custom software and ERP.",
    sectors: [
      {
        slug: "whatsapp-business-api",
        title: "WhatsApp Business API",
        blurb: "Verified messaging and chatbots",
        headline: "WhatsApp Business API for your business",
        shortTitle: "WhatsApp API",
        summary:
          "Talk to your customers on the app they open most, from a verified business number.",
        points: [
          "Business verification and an official profile, handled with you",
          "Bulk, scheduled and personalised campaigns",
          "Chatbots and automatic replies for common questions",
          "Two-way chat with images, videos and documents",
          "Marketing and utility messages: offers, reminders, order and payment updates",
          "Help applying for the blue tick, WhatsApp's official business badge",
          "Connection to your CRM and business software",
          "Delivery and read reports",
        ],
        requirements: [
          "GST certificate or a utility bill",
          "Business name, address and contact details",
          "A phone number that is not registered on WhatsApp",
          "A working business website",
          "A business email on the same domain as the website",
          "A Facebook Business Manager ID",
          "For the blue tick only: links to 5 or 6 online news articles about your business",
        ],
        pricingNote:
          "You pay a one-time setup fee, a yearly platform fee and a charge for each message, which depends on the message type.",
        faqs: [
          {
            question: "Can I use a number that is already on WhatsApp?",
            answer:
              "The number must not be active on WhatsApp when you apply. If your best number is already in use, tell us and we'll explain your options.",
          },
          {
            question: "What is the difference between marketing and utility messages?",
            answer:
              "Marketing messages promote something, such as an offer or a launch. Utility messages carry updates the customer is expecting, such as an order, payment or appointment update. Each type is charged at its own rate.",
          },
          {
            question: "Will we definitely get the blue tick?",
            answer:
              "We prepare the application and apply with you, but Meta makes the final decision.",
          },
        ],
      },
      {
        slug: "rcs-messaging",
        title: "RCS Messaging",
        blurb: "Branded rich messages with buttons",
        headline: "RCS business messaging with your brand name and logo",
        shortTitle: "RCS",
        summary:
          "The next step up from SMS. Your messages arrive in the phone's own messaging app, branded and ready to tap.",
        points: [
          "Verified sender, with your brand name and logo on every message",
          "Rich cards, images and carousels",
          "Buttons to call, open a link or reply in one tap",
          "Delivery and read reports for every campaign",
        ],
        pricingNote: "The price depends on how many messages you send.",
        faqs: [
          {
            question: "Do customers need to install an app?",
            answer: "No. RCS messages arrive in the messaging app that is already on the phone, on phones that support RCS.",
          },
        ],
      },
      {
        slug: "bulk-sms",
        title: "Bulk SMS",
        blurb: "Promotional and transactional SMS",
        headline: "Bulk SMS for promotions, OTPs and alerts",
        summary: "Reach every mobile phone, smartphone or not, even without an internet connection.",
        points: [
          "Promotional SMS for offers and launches",
          "Transactional SMS for OTPs, alerts and payment updates",
          "Scheduled and personalised campaigns",
          "A delivery report for every campaign",
          "Connection to your CRM or business software",
        ],
        pricingNote: "The price per SMS depends on your volume and the type of SMS.",
        faqs: [
          {
            question: "What is the difference between promotional and transactional SMS?",
            answer:
              "Promotional SMS is marketing, such as an offer or a launch. Transactional SMS carries a message the customer is waiting for, such as an OTP or a payment update. Each is priced separately.",
          },
        ],
      },
      {
        slug: "zoho",
        title: "Zoho",
        blurb: "Business email and CRM",
        headline: "Zoho Mail and Zoho CRM setup and support",
        summary: "Professional email on your own domain, and one place to track every lead your team is working on.",
        points: [
          "Zoho Mail on your own domain",
          "Zoho CRM for leads, follow-ups and sales",
          "Your existing email moved over from your current provider",
          "Support for your team after setup",
        ],
        pricingNote: "The price depends on the number of users and the Zoho plan.",
        faqs: [
          {
            question: "Do we need to buy the Zoho licences ourselves?",
            answer: "No. We supply the licences as well as setting them up.",
          },
        ],
      },
      {
        slug: "antivirus",
        title: "Quick Heal and Seqrite Antivirus",
        blurb: "Endpoint security and licences",
        headline: "Quick Heal and Seqrite antivirus for offices and homes",
        shortTitle: "Antivirus",
        summary: "We are a Quick Heal reseller, so we can match you with the right product for the computers you have.",
        points: [
          "Seqrite endpoint security for offices, managed from one console",
          "Quick Heal antivirus for single computers and home users",
          "Installation on every computer by our team",
          "Renewals handled for you before licences run out",
        ],
        pricingNote: "The price depends on the product, the number of computers and the length of the licence.",
        faqs: [
          {
            question: "Should an office choose Quick Heal or Seqrite?",
            answer:
              "Choose Seqrite if you have several computers and want to manage them together. Quick Heal suits a single computer or home use.",
          },
        ],
      },
      {
        slug: "call-centre-dialler",
        title: "Call Centre Dialler",
        blurb: "Cloud or on-premises calling",
        headline: "Call centre dialler: cloud and on-premises",
        shortTitle: "Dialler",
        summary: "A complete calling setup for sales, support and collections teams.",
        points: [
          "Cloud dialler: no hardware at your office, and agents can work from anywhere",
          "On-premises dialler: runs on your own servers, so call records stay with you",
          "Works with GSM gateways and EPABX",
          "A CRM linked to the dialler, with call recording and reports",
        ],
        pricingNote:
          "The price depends on the number of agent seats and whether you choose cloud or on-premises.",
        faqs: [],
      },
      {
        slug: "cloud-email-solutions",
        title: "Cloud and Email Solutions",
        shortTitle: "Cloud and Email",
        blurb: "Google Workspace, Microsoft 365, AWS",
        headline: "Cloud and business email solutions",
        summary: "One partner for the online tools your office runs on. We help you choose, set them up and look after them.",
        points: [
          "Google Workspace: Gmail, Google Drive and Google Meet",
          "Microsoft 365, SharePoint and Azure",
          "Zoho Mail and Zoho CRM",
          "Domains and hosting from GoDaddy and BigRock",
          "Cloud servers on AWS and Rackspace",
          "Windows licences and antivirus e-licences",
          "Video conferencing",
        ],
        pricingNote: "The price depends on the product, the number of users and the plan.",
        faqs: [
          {
            question: "Which email platform should we choose?",
            answer:
              "Google Workspace, Microsoft 365 and Zoho Mail all work well. Tell us how your team works and which tools you already use, and we'll recommend one.",
          },
        ],
      },
      {
        slug: "application-development",
        title: "Application and Tool Development",
        shortTitle: "App Development",
        blurb: "Custom apps, tools and integrations",
        headline: "Custom application and tool development",
        summary: "Software built around the way your organisation works, not the other way round.",
        points: [
          "Custom applications and internal tools",
          "SQL and database work",
          "Security and compliance built in from the start",
          "Integration with your existing systems through APIs",
          "Full stack developers",
          "Support and training after delivery",
          "Help available day and night",
        ],
        pricingNote: "The price depends on what the application needs to do.",
        faqs: [
          {
            question: "Can a new tool work with the software we already use?",
            answer: "Yes. We connect it to your existing systems through APIs, so the same data does not have to be entered twice.",
          },
        ],
      },
      {
        slug: "erp-solutions",
        title: "ERP Solutions",
        shortTitle: "ERP",
        blurb: "SAP, open-source and SaaS ERP",
        headline: "ERP solutions: SAP, open-source and SaaS",
        summary: "The right ERP for your size and budget, shaped around the way you work.",
        points: ["SAP", "Open-source ERP", "SaaS ERP on a subscription", "Customisation to your requirements"],
        pricingNote: "The price depends on the platform, the number of users and how much customisation you need.",
        faqs: [
          {
            question: "Which ERP is right for us?",
            answer:
              "It depends on your size, budget and processes. We go through your requirement and recommend the option that fits.",
          },
        ],
      },
    ],
    feature: {
      figure: "phone",
      title: "One message, three ways to send it",
      intro: "Each channel has its own strength. We help you choose, or run all three together.",
      items: [
        {
          title: "SMS",
          text: "Reaches every mobile phone, with or without internet. The safe choice for OTPs and alerts.",
        },
        {
          title: "RCS",
          text: "Arrives in the phone's own messaging app, with your brand name, images and buttons.",
        },
        {
          title: "WhatsApp",
          text: "A two-way conversation with automatic replies, in the app your customers already use.",
        },
      ],
    },
    closing: {
      title: "Tell us your monthly volume.",
      text: "Share the channel and how many messages or calls you expect, and we'll reply with a plan and a price.",
    },
  },
  {
    slug: "it",
    name: "IT",
    headline: "Everything your office IT needs, from one vendor.",
    intro:
      "Laptops and desktops on rent or for sale, networks, security systems, websites, data backup, IT engineers, consultancy and yearly maintenance.",
    sectors: [
      {
        slug: "it-rentals",
        title: "IT Rentals",
        blurb: "Laptops, desktops and servers on rent",
        headline: "Laptop, desktop and server on rent",
        shortTitle: "Rentals",
        summary:
          "Get the equipment you need without buying it. Laptops start at ₹1,500 a month and desktops at ₹700 a month.",
        points: [
          "Laptops and desktops for offices, projects, training and events",
          "Servers, printers and GSM gateways",
          "Rent by the day, by the month or for longer",
        ],
        prices: [
          { label: "Laptop", price: "Starts at ₹1,500 a month" },
          { label: "Desktop", price: "Starts at ₹700 a month" },
          { label: "Servers, printers and GSM gateways", price: "Price on request" },
        ],
        pricingNote:
          "These are starting prices. The final rent depends on the specification, the quantity and how long you need it.",
        faqs: [
          {
            question: "Is there a minimum quantity?",
            answer: "No. You can rent a single laptop or equip a whole office.",
          },
        ],
      },
      {
        slug: "refurbished-laptops",
        title: "Refurbished Laptops",
        blurb: "A++ and A+ condition, tested laptops",
        headline: "Refurbished laptops for sale in A++ and A+ condition",
        shortTitle: "Refurbished",
        summary: "Business-class HP, Dell and Lenovo laptops that look and work close to new, ready to use from day one.",
        points: [
          "Screen, battery, keyboard and body checked before delivery",
          "Right for offices, students and bulk orders",
          "Laptops matched to your work and budget",
        ],
        pricingNote:
          "The price depends on the model and specification. Tell us what you need and we'll send matching laptops with prices.",
        faqs: [],
      },
      {
        slug: "networking",
        title: "Networking",
        blurb: "Cabling, switches and Wi-Fi",
        headline: "Office networking and Wi-Fi installation",
        summary: "A wired and wireless network your whole office can rely on.",
        points: [
          "Structured cabling and network switches",
          "Wi-Fi coverage across the whole premises",
          "Bandwidth shared evenly, so the connection stays stable",
        ],
        faqs: [],
      },
      {
        slug: "firewall",
        title: "Firewall",
        blurb: "Sophos firewalls, set up and supported",
        headline: "Sophos firewall supply, configuration and support",
        summary: "Keep threats out of your network with a Sophos firewall set up for the way your office works.",
        points: ["Sophos firewall supply and installation", "Security policies configured for your office", "Ongoing support"],
        faqs: [],
      },
      {
        slug: "new-office-it-infra",
        title: "New Office IT Infra",
        blurb: "Full IT setup for new offices",
        headline: "Complete IT setup for a new office",
        shortTitle: "Office Infra",
        summary: "Planned before the furniture arrives, so your office works from the first day.",
        points: [
          "Servers and data centre setup",
          "Network, Wi-Fi and EPABX",
          "Extension of your existing setup as you grow",
        ],
        faqs: [],
      },
      {
        slug: "cctv",
        title: "CCTV",
        blurb: "CP Plus cameras installed",
        headline: "CP Plus CCTV camera installation",
        summary: "Keep an eye on your premises, live on your phone or recorded to watch later.",
        points: [
          "CP Plus cameras and recorders",
          "Installation, with viewing set up on your phone",
          "Maintenance and support",
        ],
        faqs: [],
      },
      {
        slug: "security-alarm",
        title: "Security Alarm",
        blurb: "Intrusion alarms installed",
        headline: "Security alarm systems for offices and shops",
        shortTitle: "Alarm",
        summary: "An intrusion alarm that goes off the moment someone breaks in.",
        points: ["CP Plus and Hikvision alarm systems", "Supply and installation", "Testing at handover, and support afterwards"],
        faqs: [],
      },
      {
        slug: "biometric",
        title: "Biometric",
        blurb: "Attendance and door access",
        headline: "Biometric attendance and access control",
        summary: "Record attendance and control who comes in, by fingerprint or face.",
        points: [
          "Attendance machines",
          "Door access control",
          "eSSL, Secureye, Matrix, CP Plus and Hikvision",
          "Installation and support",
        ],
        faqs: [],
      },
      {
        slug: "websites",
        title: "Website Creation and Maintenance",
        blurb: "New sites and maintenance",
        headline: "Website design, creation and maintenance",
        shortTitle: "Websites",
        summary: "A website that presents your business well, and someone to keep it running.",
        points: [
          "New websites designed and built",
          "Maintenance of your current website, whoever built it",
          "Website security",
        ],
        pricingNote: "The price depends on the number of pages and the features you need.",
        faqs: [],
      },
      {
        slug: "it-amc",
        title: "IT AMC",
        blurb: "Yearly IT maintenance",
        headline: "IT AMC: annual maintenance contract",
        summary: "One yearly contract that keeps your IT running, with a team you can call when something goes wrong.",
        points: [
          "Onsite support for computers, servers, network and peripherals",
          "A permanent engineer at your office, if you need one",
          "Cover for equipment you already own, after we inspect it",
          "IT staff on the same yearly contract",
        ],
        pricingNote:
          "The price depends on the devices covered, the level of support and whether you need an engineer on site full time.",
        faqs: [],
      },
      {
        slug: "data-security",
        title: "Data Security and Backup",
        shortTitle: "Data Security",
        blurb: "Backup, storage and access control",
        headline: "Data security and backup for your office",
        summary: "Company data that is backed up, easy to recover and seen only by the right people.",
        points: [
          "Cloud storage",
          "An office shared drive (NAS) synced with Active Directory in real time",
          "Automatic daily backup of servers",
          "Regular backup of critical files and systems",
          "Retention periods set for your records",
          "Access limited to the people who need it",
          "IMAP email, so mail stays on the server",
          "Company data kept safe when an employee leaves",
        ],
        pricingNote: "The price depends on how much data you hold and how it should be stored and backed up.",
        faqs: [
          {
            question: "What happens to data when an employee leaves?",
            answer: "We close their access, and their files and email stay with the company.",
          },
        ],
      },
      {
        slug: "it-manpower",
        title: "IT Manpower",
        blurb: "Onsite and remote IT engineers",
        headline: "Onsite and remote IT engineers",
        summary: "Skilled IT engineers for your organisation, with the team sized to your workload and budget.",
        points: [
          "L1 and L2 engineers at your office",
          "L3 support, remotely",
          "Staffing planned to keep costs down",
        ],
        pricingNote: "The price depends on the support level, the number of engineers and the hours you need.",
        faqs: [
          {
            question: "What do L1, L2 and L3 support mean?",
            answer:
              "L1 handles everyday user issues, L2 handles deeper system and network faults, and L3 handles the most complex problems.",
          },
        ],
      },
      {
        slug: "it-consultancy",
        title: "IT Consultancy",
        shortTitle: "Consultancy",
        blurb: "IT strategy, vendors and planning",
        headline: "IT consultancy for your organisation",
        summary: "Clear advice on what your IT needs today, and a plan for what comes next.",
        points: [
          "A review of your IT requirements, and help meeting them",
          "Working with your management to improve how IT runs",
          "Reliable IT vendors, chosen at the right cost",
          "IT strategy",
          "Data security",
          "Planning for future expansion",
        ],
        pricingNote: "The price depends on the scope of the work.",
        faqs: [],
      },
    ],
    feature: {
      figure: "rack",
      title: "From bare floor to working office",
      intro: "A typical new office setup goes in from the ground up, in this order.",
      items: [
        {
          title: "The network",
          text: "Cabling, switches, Wi-Fi and the firewall go in before anything else.",
        },
        {
          title: "The equipment",
          text: "Servers, desktops, laptops and printers, bought or on rent.",
        },
        {
          title: "The security systems",
          text: "CCTV, alarm and biometric access control.",
        },
        {
          title: "The upkeep",
          text: "A yearly maintenance contract keeps all of it running.",
        },
      ],
    },
    closing: {
      title: "Setting up or upgrading an office?",
      text: "Tell us the number of seats and what you have today, and we'll plan it with you.",
    },
  },
  {
    slug: "telecom",
    name: "Telecom",
    headline: "Know what your tower can safely carry.",
    intro: "Tower and pole loading validation, soil testing and structural engineering for telecom sites.",
    sectors: [
      {
        slug: "tlva",
        title: "TLVA: Tower Loading Validation",
        blurb: "Tower capacity for new antennas",
        headline: "TLVA: tower loading validation for telecom sites",
        shortTitle: "TLVA",
        summary:
          "Find out whether a tower can safely take more antennas before they go up. We check it with field data and design analysis.",
        points: [
          "Ground-based towers, rooftop towers, rooftop poles and ground-based masts",
          "Angular, tubular and hybrid sections",
          "A clear recommendation: add the antennas, or strengthen the tower first",
        ],
        pricingNote: "The price depends on the number of sites, the structure type and whether drawings are available.",
        faqs: [
          {
            question: "Why is loading validation needed?",
            answer: "A tower can collapse when the antenna load goes beyond what it was designed to carry.",
          },
          {
            question: "Is loading measured by the antenna's weight?",
            answer: "No. Loading depends on the antenna's surface area, not its weight.",
          },
          {
            question: "What makes up a cell site?",
            answer:
              "A tower or other raised structure on its foundation, a power supply with backup such as a diesel generator, and a shelter, cage or shed for the equipment. The tower carries the GSM and microwave antennas, RF cables, a lightning arrester and an aviation lamp.",
          },
          {
            question: "What happens if a tower cannot be strengthened?",
            answer: "We recommend one of two things: block the site from further loading, or move the antennas elsewhere.",
          },
        ],
      },
      {
        slug: "plva",
        title: "PLVA: Pole Loading Validation",
        blurb: "Pole capacity checks",
        headline: "PLVA: pole loading validation",
        shortTitle: "PLVA",
        summary: "The same loading check, carried out for poles, including tubular rooftop poles.",
        points: ["Capacity check before new antennas go up", "Strengthening recommended where it is needed"],
        pricingNote: "The price depends on the number of sites, the pole type and whether drawings are available.",
        faqs: [],
      },
      {
        slug: "soil-testing",
        title: "Soil Testing",
        blurb: "Geo-technical site investigation",
        headline: "Soil testing for telecom tower foundations",
        summary: "A geo-technical study of the ground at your site, so foundations are designed and checked on real data.",
        points: ["Soil investigation at the site", "Findings for foundation design and validation"],
        faqs: [],
      },
      {
        slug: "structural-engineering",
        title: "Structural Engineering",
        blurb: "Analysis and strengthening design",
        headline: "Structural engineering for towers and poles",
        shortTitle: "Structural",
        summary: "Engineering for towers, poles and the buildings they stand on.",
        points: ["Structural analysis", "Strengthening design and drawings"],
        faqs: [],
      },
      {
        slug: "non-destructive-testing",
        title: "Non-Destructive Testing",
        blurb: "Testing without damage",
        headline: "Non-destructive testing of foundations and buildings",
        shortTitle: "NDT",
        summary: "Find out the condition of a foundation or building without damaging it.",
        points: ["Assessment of foundations and buildings", "Reports that feed into strengthening design"],
        faqs: [],
      },
    ],
    feature: {
      figure: "tower",
      title: "How a validation runs",
      intro:
        "Towers can collapse when antenna loading goes beyond the designed capacity. A validation runs in three stages.",
      items: [
        {
          title: "Loading validation analysis",
          text: "A site survey with a physical civil check. The tower design is matched from records, or found by a detailed tower survey and reverse engineering when it is unknown. The loading analysis ends in a tower status (TSF) report.",
        },
        {
          title: "Strengthening design",
          text: "Foundation and building data, with non-destructive testing. Where strengthening is possible, a pre-strengthening survey and analysis lead to the strengthening drawing. Where it is not, we recommend blocking the site or relocating the antennas.",
        },
        {
          title: "Strengthening execution",
          text: "Strengthening work on site, then audit and inspection, a work completion certificate and an updated TSF report with the tower's new status.",
        },
      ],
      outcomesTitle: "The report gives one of three results",
      outcomes: ["Safe and sharable", "Safe and non-sharable", "Unsafe and non-sharable"],
    },
    closing: {
      title: "Planning to add antennas to a site?",
      text: "Send us the site type and location, and we'll explain what a validation involves.",
    },
  },
];
