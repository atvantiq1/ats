import type { Vertical } from "./types";

/**
 * The three trades and their services, in the order they appear across the site.
 */
export const verticals: Vertical[] = [
  {
    slug: "digital",
    name: "Digital",
    headline: "Reach your customers where they already read.",
    intro:
      "Business messaging on WhatsApp, RCS and SMS, call centre diallers, cloud and email, antivirus, custom applications and ERP. We set each one up and stay on for support.",
    sectors: [
      {
        slug: "whatsapp-business-api",
        title: "WhatsApp Business API",
        blurb: "Verified bulk messaging and chatbots",
        headline: "WhatsApp Business API for your business",
        shortTitle: "WhatsApp API",
        summary:
          "Send updates, offers and support replies on WhatsApp at scale. The API connects WhatsApp to the systems your business already uses, so conversations can be managed and automated.",
        points: [
          "Official business profile and account verification",
          "Bulk, scheduled and personalised messages",
          "Automated replies and chatbots",
          "Two-way conversations with images, videos and documents",
          "Marketing and utility messages: offers, reminders, order and payment updates",
          "Help applying for the blue tick, WhatsApp's official business badge",
          "Connects to your CRM and the systems you already use",
          "Delivery and read reports",
        ],
        requirements: [
          "GST certificate or utility bill",
          "Business name, address and contact details",
          "A phone number not yet registered on WhatsApp",
          "A working business website",
          "A business email on the same domain as the website",
          "A Facebook Business Manager ID",
          "For the blue tick only: links to 5 or 6 online news articles about your business",
        ],
        pricingNote:
          "The price is made up of a setup fee, a yearly platform fee and per-message charges that depend on the message type. Tell us your expected volume and we send a quote.",
        faqs: [
          {
            question: "What documents do I need for the WhatsApp Business API?",
            answer:
              "A GST certificate or utility bill, your business name, address and contact details, a phone number not yet registered on WhatsApp, a working business website, a business email on the same domain as the website, and a Facebook Business Manager ID.",
          },
          {
            question: "Can I use a number that is already on WhatsApp?",
            answer:
              "The number you register must not be active on WhatsApp when you apply. Tell us your situation and we will explain the options.",
          },
          {
            question: "Can replies be automated?",
            answer:
              "Yes. Automated replies and chatbots can answer common questions and pass conversations to your team.",
          },
          {
            question: "What are marketing and utility messages?",
            answer:
              "Marketing messages carry offers and promotions. Utility messages carry updates a customer expects, such as order, payment or appointment updates. Each type has its own per-message charge.",
          },
          {
            question: "Can we get the blue tick on WhatsApp?",
            answer:
              "We help you apply. Along with the standard documents, you need links to 5 or 6 online news articles about your business. The final decision is made by Meta.",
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
          "The upgraded form of SMS. Messages arrive in the phone's own messaging app with your brand name, logo, images and buttons.",
        points: [
          "Verified sender: your name and logo on every message",
          "Rich cards, images and carousels",
          "One-tap buttons to call, open a link or reply",
          "Delivery and read reports for each campaign",
        ],
        pricingNote:
          "The price depends on how many messages you send. Tell us your expected volume and we send a quote.",
        faqs: [
          {
            question: "What is RCS messaging?",
            answer:
              "RCS is the upgraded form of SMS. Messages carry your brand name, logo, images and buttons.",
          },
          {
            question: "Do customers need to install an app?",
            answer:
              "No. RCS messages arrive in the phone's own messaging app on supported phones.",
          },
          {
            question: "How is RCS different from SMS?",
            answer:
              "SMS is plain text. RCS adds a verified sender, rich cards, images, carousels and one-tap buttons, with delivery and read reports.",
          },
        ],
      },
      {
        slug: "bulk-sms",
        title: "Bulk SMS",
        blurb: "Promotional and transactional SMS",
        headline: "Bulk SMS service for promotions and alerts",
        summary: "Reach every mobile phone, with or without internet.",
        points: [
          "Promotional SMS for offers and launches",
          "Transactional SMS for OTPs, alerts and payment updates",
          "Scheduled and personalised campaigns",
          "Delivery reports",
          "Connects to your CRM or business software",
        ],
        pricingNote:
          "The price per SMS depends on the volume and the type of SMS. Tell us your expected volume and we send a quote.",
        faqs: [
          {
            question: "What is the difference between promotional and transactional SMS?",
            answer:
              "Promotional SMS carries offers and launches. Transactional SMS carries OTPs, alerts and payment updates.",
          },
          {
            question: "Can I schedule SMS campaigns?",
            answer:
              "Yes. Campaigns can be scheduled to go out at the time you choose.",
          },
          {
            question: "Will I get delivery reports?",
            answer:
              "Yes. Each campaign comes with delivery reports.",
          },
        ],
      },
      {
        slug: "zoho",
        title: "Zoho",
        blurb: "Business email and CRM",
        headline: "Zoho Mail and Zoho CRM setup and support",
        summary: "We supply, set up and support Zoho for your team.",
        points: [
          "Zoho Mail: business email on your own domain",
          "Zoho CRM: leads, follow-ups and sales in one place",
          "Migration from your current email provider",
        ],
        pricingNote:
          "The price depends on the number of users and the Zoho plan. Tell us how many people need it and we send a quote.",
        faqs: [
          {
            question: "Can you move our existing email to Zoho Mail?",
            answer:
              "Yes. We migrate your email from your current provider to Zoho Mail on your own domain.",
          },
          {
            question: "Do you help after setup?",
            answer:
              "Yes. We supply, set up and support Zoho for your team.",
          },
        ],
      },
      {
        slug: "antivirus",
        title: "Quick Heal and Seqrite Antivirus",
        blurb: "Endpoint security and licences",
        headline: "Quick Heal and Seqrite antivirus for offices and homes",
        shortTitle: "Antivirus",
        summary:
          "We are a Quick Heal reseller. Licences are supplied, installed and renewed by our team.",
        points: [
          "Seqrite endpoint security for offices, managed from one console",
          "Quick Heal antivirus for single computers and home users",
          "Licence renewals handled for you",
        ],
        pricingNote:
          "The price depends on the product, the number of computers and the licence length. Tell us your count and we send a quote.",
        faqs: [
          {
            question: "Should an office choose Quick Heal or Seqrite?",
            answer:
              "Seqrite is built for offices and is managed from one console across all computers. Quick Heal suits single computers and home users.",
          },
          {
            question: "Do you handle licence renewals?",
            answer:
              "Yes. We supply, install and renew licences for you.",
          },
        ],
      },
      {
        slug: "call-centre-dialler",
        title: "Call Centre Dialler",
        blurb: "Cloud or on-premises calling",
        headline: "Call centre dialler: cloud and on-premises",
        shortTitle: "Dialler",
        summary: "Complete calling setups for sales, support and collections teams.",
        points: [
          "Cloud dialler: no hardware at your office, agents work from anywhere",
          "On-premises dialler: installed on your servers, with full control of call records",
          "Works with GSM gateways and EPABX",
          "CRM linked to the dialler, with call recording and reports",
        ],
        pricingNote:
          "The price depends on the number of agent seats and whether you choose cloud or on-premises. Tell us your team size and we send a quote.",
        faqs: [
          {
            question: "Should we choose a cloud or an on-premises dialler?",
            answer:
              "A cloud dialler needs no hardware at your office and lets agents work from anywhere. An on-premises dialler runs on your own servers and keeps full control of call records with you.",
          },
          {
            question: "Does it work with GSM gateways and EPABX?",
            answer:
              "Yes. The dialler works with GSM gateways and EPABX.",
          },
          {
            question: "Can calls be recorded?",
            answer:
              "Yes. The dialler is linked to a CRM with call recording and reports.",
          },
        ],
      },
      {
        slug: "cloud-email-solutions",
        title: "Cloud and Email Solutions",
        shortTitle: "Cloud and Email",
        blurb: "Google Workspace, Microsoft 365, AWS",
        headline: "Cloud and business email solutions",
        summary:
          "We supply, set up and support the cloud tools an office runs on: email, file storage, video calls, hosting and licences.",
        points: [
          "Google Workspace (G Suite): Gmail, Google Drive and Google Meet",
          "Microsoft 365, SharePoint and Azure",
          "Zoho Mail and Zoho CRM",
          "Domains and hosting with GoDaddy and BigRock",
          "Cloud servers on AWS and Rackspace",
          "Windows licensing and antivirus e-licence portals",
          "Video conferencing solutions",
        ],
        pricingNote:
          "The price depends on the product, the number of users and the plan. Tell us what you use today and we send a quote.",
        faqs: [
          {
            question: "Which email platforms do you supply?",
            answer:
              "Google Workspace, Microsoft 365 and Zoho Mail. Tell us how your team works and we help you choose.",
          },
          {
            question: "Do you also handle domains, hosting and cloud servers?",
            answer:
              "Yes. We work with GoDaddy and BigRock for domains and hosting, and with AWS and Rackspace for cloud servers.",
          },
          {
            question: "Can you supply Windows and antivirus licences?",
            answer:
              "Yes. We supply Windows licences, and antivirus licences through e-licence portals.",
          },
        ],
      },
      {
        slug: "application-development",
        title: "Application and Tool Development",
        shortTitle: "App Development",
        blurb: "Custom apps, tools and integrations",
        headline: "Custom application and tool development",
        summary:
          "Applications and internal tools built around the way your organisation works, with security and compliance designed in.",
        points: [
          "Customised application development",
          "SQL and database expertise",
          "Apps and tools built with enhanced security",
          "API integration with the systems you already use",
          "Full stack developers available",
          "Compliance and data security",
          "Vendor support and training",
          "Day and night availability",
        ],
        pricingNote:
          "The price depends on what the application must do. Share your requirement and we send a plan and a quote.",
        faqs: [
          {
            question: "Can a new tool connect to the software we already use?",
            answer: "Yes. API integration is part of our development work.",
          },
          {
            question: "Do you support the application after it is delivered?",
            answer: "Yes. We give vendor support and train your team to use it.",
          },
          {
            question: "How is security handled?",
            answer:
              "Apps and tools are built with enhanced security, with attention to compliance and data security throughout.",
          },
        ],
      },
      {
        slug: "erp-solutions",
        title: "ERP Solutions",
        shortTitle: "ERP",
        blurb: "SAP, open-source and SaaS ERP",
        headline: "ERP solutions: SAP, open-source and SaaS",
        summary: "ERP chosen to fit your organisation and customised to your requirement.",
        points: [
          "SAP solutions",
          "Open-source ERP",
          "SaaS (subscription) ERP",
          "Customisation as per your requirement",
        ],
        pricingNote:
          "The price depends on the ERP platform, the number of users and the customisation needed.",
        faqs: [
          {
            question: "Which ERP is right for us?",
            answer:
              "We offer SAP, open-source and SaaS ERP. Tell us your requirement and we help you choose the option that fits.",
          },
          {
            question: "Can the ERP be customised?",
            answer: "Yes. We customise the ERP as per your requirement.",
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
          text: "Arrives in the phone's own messaging app, carrying your brand name, images and buttons.",
        },
        {
          title: "WhatsApp",
          text: "A two-way conversation with automated replies, in the app your customers already use.",
        },
      ],
    },
    closing: {
      title: "Tell us your monthly volume.",
      text: "Share the channel and how many messages or calls you expect. We will reply with a plan and a rate.",
    },
  },
  {
    slug: "it",
    name: "IT",
    headline: "Everything your office IT needs, from one vendor.",
    intro:
      "Hardware on rent or sale, networks, security systems, websites, data backup, IT engineers, consultancy and yearly maintenance. Supplied, installed and supported by the same team.",
    sectors: [
      {
        slug: "it-rentals",
        title: "IT Rentals",
        blurb: "Laptops, desktops and servers on rent",
        headline: "Laptop, desktop and server on rent",
        shortTitle: "Rentals",
        summary:
          "Laptops, desktops, servers, printers and GSM gateways on rent, for a day, a month or longer, in any quantity.",
        points: [
          "Laptops from ₹1,500 a month",
          "Desktops from ₹700 a month",
          "Daily, monthly or long-term rental, any quantity",
          "Servers, printers and GSM gateways on request",
        ],
        prices: [
          { label: "Laptop", price: "From ₹1,500 a month" },
          { label: "Desktop", price: "From ₹700 a month" },
          { label: "Servers, printers, GSM gateways", price: "On request" },
        ],
        pricingNote:
          "Starting prices. The final rent depends on the specification, quantity and rental period. Send your requirement for an exact quote.",
        faqs: [
          {
            question: "Can I rent for a short period?",
            answer:
              "Yes. Rent by the day, by the month or for longer, for offices, projects and events.",
          },
          {
            question: "How much does it cost to rent a laptop or desktop?",
            answer:
              "Laptops start at ₹1,500 a month and desktops at ₹700 a month. The final rent depends on the specification, quantity and period.",
          },
          {
            question: "Is there a minimum quantity?",
            answer: "No. We rent anything from a single unit to a full office.",
          },
          {
            question: "What can I rent?",
            answer:
              "Laptops, desktops, servers, printers and GSM gateways.",
          },
          {
            question: "How do I get a rental quote?",
            answer:
              "Tell us the items, the quantity and how long you need them, by phone or with the form on this page.",
          },
        ],
      },
      {
        slug: "refurbished-laptops",
        title: "Refurbished Laptops",
        blurb: "A+ condition, tested laptops",
        headline: "Refurbished laptops for sale in A+ condition",
        shortTitle: "Refurbished",
        summary: "A+ condition HP, Dell and Lenovo laptops for sale, tested and ready to use.",
        points: [
          "HP, Dell and Lenovo laptops",
          "A+ grade, checked before delivery",
          "Suitable for offices, students and bulk orders",
        ],
        pricingNote:
          "The price depends on the model and specification. Tell us what you need and we send matching laptops with prices.",
        faqs: [
          {
            question: "Which brands do you sell?",
            answer: "HP, Dell and Lenovo.",
          },
          {
            question: "What condition are the laptops in?",
            answer:
              "They are A+ grade and checked before delivery.",
          },
          {
            question: "Do you supply bulk orders?",
            answer:
              "Yes. We supply offices, students and bulk orders.",
          },
        ],
      },
      {
        slug: "networking",
        title: "Networking",
        blurb: "Cabling, switches and Wi-Fi",
        headline: "Office networking and Wi-Fi installation",
        summary: "Wired and wireless networks that stay stable across the whole premises.",
        points: [
          "Structured cabling and network switches",
          "Wi-Fi for the whole premises",
          "Stable distribution of bandwidth",
        ],
        faqs: [
          {
            question: "Can you cover the whole office with Wi-Fi?",
            answer:
              "Yes. We install Wi-Fi for the whole premises with stable distribution of bandwidth.",
          },
          {
            question: "Do you do structured cabling?",
            answer:
              "Yes. We install structured cabling and network switches.",
          },
        ],
      },
      {
        slug: "firewall",
        title: "Firewall",
        blurb: "Sophos firewalls, set up and supported",
        headline: "Sophos firewall supply, configuration and support",
        summary: "We resell Sophos firewalls and look after them: supply, configuration and ongoing support.",
        points: ["Sophos firewall supply and installation", "Configuration and policy setup", "Ongoing support"],
        faqs: [
          {
            question: "Which firewall brand do you sell?",
            answer: "Sophos. We supply, install, configure and support Sophos firewalls.",
          },
          {
            question: "Do you configure the firewall after installing it?",
            answer:
              "Yes. We supply and install the firewall, then set up its configuration and policies.",
          },
          {
            question: "Is support available after setup?",
            answer:
              "Yes. We provide ongoing support after installation.",
          },
        ],
      },
      {
        slug: "new-office-it-infra",
        title: "New Office IT Infra",
        blurb: "Full IT setup for new offices",
        headline: "Complete IT setup for a new office",
        shortTitle: "Office Infra",
        summary: "A complete IT setup for a new office, planned before the furniture arrives.",
        points: [
          "Servers and data centre setup",
          "Network, Wi-Fi and EPABX",
          "Extension of existing IT infra",
        ],
        faqs: [
          {
            question: "What does a new office IT setup include?",
            answer:
              "Servers and data centre setup, network, Wi-Fi and EPABX, planned before the furniture arrives.",
          },
          {
            question: "Can you extend our existing IT setup?",
            answer:
              "Yes. We extend existing IT infrastructure as well as setting up new offices.",
          },
        ],
      },
      {
        slug: "cctv",
        title: "CCTV",
        blurb: "CP Plus cameras installed",
        headline: "CP Plus CCTV camera installation",
        summary: "CP Plus camera systems, installed and maintained.",
        points: [
          "CP Plus cameras and recorders",
          "Installation and remote viewing setup",
          "Maintenance and support",
        ],
        faqs: [
          {
            question: "Which CCTV brand do you install?",
            answer:
              "We install CP Plus cameras and recorders.",
          },
          {
            question: "Can I watch the cameras from my phone?",
            answer:
              "We set up remote viewing so you can see the cameras when you are away from the site.",
          },
          {
            question: "Do you maintain CCTV systems?",
            answer:
              "Yes. We provide maintenance and support after installation.",
          },
        ],
      },
      {
        slug: "security-alarm",
        title: "Security Alarm",
        blurb: "Intrusion alarms installed",
        headline: "Security alarm systems for offices and shops",
        shortTitle: "Alarm",
        summary: "CP Plus and Hikvision intrusion alarm systems for offices and shops.",
        points: ["CP Plus and Hikvision alarm systems", "Supply and installation", "Testing and support"],
        faqs: [
          {
            question: "Which alarm brands do you install?",
            answer: "CP Plus and Hikvision.",
          },
          {
            question: "Where can the alarm be installed?",
            answer:
              "We install intrusion alarm systems for offices and shops.",
          },
          {
            question: "Do you test the alarm after installation?",
            answer:
              "Yes. We test the system and provide support afterwards.",
          },
        ],
      },
      {
        slug: "biometric",
        title: "Biometric",
        blurb: "Attendance and door access",
        headline: "Biometric attendance and access control",
        summary: "Attendance and access control by fingerprint or face, from eSSL, Secureye, Matrix, CP Plus and Hikvision.",
        points: [
          "Brands: eSSL, Secureye, Matrix, CP Plus and Hikvision",
          "Attendance machines",
          "Door access control",
          "Installation and support",
        ],
        faqs: [
          {
            question: "Which biometric brands do you supply?",
            answer: "eSSL, Secureye, Matrix, CP Plus and Hikvision.",
          },
          {
            question: "Fingerprint or face recognition?",
            answer:
              "Both are available for attendance and access control.",
          },
          {
            question: "Can it control door access?",
            answer:
              "Yes. We install door access control as well as attendance machines.",
          },
        ],
      },
      {
        slug: "websites",
        title: "Website Creation and Maintenance",
        blurb: "New sites and maintenance",
        headline: "Website design, creation and maintenance",
        shortTitle: "Websites",
        summary: "New websites, and care for the one you already have.",
        points: ["New website creation", "Maintenance of existing websites", "Website security"],
        pricingNote:
          "The price depends on the number of pages and features you need.",
        faqs: [
          {
            question: "Can you maintain a website someone else built?",
            answer:
              "Yes. We maintain existing websites as well as building new ones.",
          },
          {
            question: "Do you look after website security?",
            answer:
              "Yes. Website security is part of our maintenance work.",
          },
        ],
      },
      {
        slug: "it-amc",
        title: "IT AMC",
        blurb: "Yearly IT maintenance",
        headline: "IT AMC: annual maintenance contract",
        summary: "An annual maintenance contract for your IT equipment and the people who look after it.",
        points: [
          "Onsite support for computers, servers, network and peripherals",
          "A permanent engineer at your premises, if you need one",
          "AMC for used IT equipment, renewed after we assess it",
          "IT manpower on an annual contract",
        ],
        pricingNote:
          "The price depends on the devices covered, the support level and whether you need an engineer on site full time.",
        faqs: [
          {
            question: "What does the AMC cover?",
            answer:
              "Onsite support for computers, servers, network and peripherals. You can add a permanent engineer at your premises and IT manpower on the same annual contract.",
          },
          {
            question: "Can you take over the AMC for equipment we already use?",
            answer:
              "Yes. We assess the equipment first, then renew the AMC for it.",
          },
          {
            question: "Can an engineer be based at our office?",
            answer:
              "Yes. We can place a permanent engineer at your premises as part of the AMC.",
          },
        ],
      },
      {
        slug: "data-security",
        title: "Data Security and Backup",
        shortTitle: "Data Security",
        blurb: "Backup, storage and access control",
        headline: "Data security and backup for your office",
        summary:
          "Keep company data backed up, recoverable and in the right hands, on the cloud or on your own premises.",
        points: [
          "Cloud storage",
          "On-premises shared drive (NAS) synced in real time with Active Directory",
          "Automated daily backup of servers",
          "Periodic backup of critical resources",
          "Data retention periods set for your records",
          "Access restriction",
          "IMAP email setup, so mail stays on the server",
          "Resource exit: company data kept safe when someone leaves",
        ],
        pricingNote:
          "The price depends on how much data you hold and how it should be stored and backed up.",
        faqs: [
          {
            question: "Can our shared drive use our existing user accounts?",
            answer:
              "Yes. We set up an on-premises shared drive (NAS) that syncs in real time with Active Directory.",
          },
          {
            question: "Are server backups automatic?",
            answer:
              "Yes. We automate the daily backup of servers and schedule periodic backups of critical resources.",
          },
          {
            question: "What happens to data when an employee leaves?",
            answer: "We handle resource exit, so the company keeps the data and access is closed.",
          },
        ],
      },
      {
        slug: "it-manpower",
        title: "IT Manpower",
        blurb: "Onsite and remote IT engineers",
        headline: "Onsite and remote IT engineers",
        summary: "IT engineers for your organisation, onsite or remote, allocated to keep costs in check.",
        points: [
          "Onsite L1 and L2 engineers",
          "Remote L3 support",
          "Manpower allocation planned for cost optimisation",
        ],
        pricingNote:
          "The price depends on the support level, the number of engineers and the hours you need.",
        faqs: [
          {
            question: "What do L1, L2 and L3 support mean?",
            answer:
              "L1 handles everyday user issues, L2 handles deeper system and network faults, and L3 handles the most complex problems. We place L1 and L2 engineers onsite and give L3 support remotely.",
          },
          {
            question: "How do you keep the cost down?",
            answer: "We allocate manpower to your requirement with cost optimisation in mind.",
          },
        ],
      },
      {
        slug: "it-consultancy",
        title: "IT Consultancy",
        shortTitle: "Consultancy",
        blurb: "IT strategy, vendors and planning",
        headline: "IT consultancy for your organisation",
        summary:
          "We understand your organisation's IT needs, work with your management to improve the IT function, and plan what comes next.",
        points: [
          "Understanding and fulfilling your organisation's IT requirements",
          "Value addition in IT",
          "Working with top management to improve the IT function",
          "Onboarding reliable IT vendors, with cost optimisation",
          "Defining IT strategies",
          "Data security",
          "IT infrastructure extension planning",
        ],
        pricingNote:
          "The price depends on the scope of the work. Tell us what you need and we send a proposal.",
        faqs: [
          {
            question: "Can you help us choose IT vendors?",
            answer:
              "Yes. We onboard reliable IT vendors as per your requirement, with cost optimisation.",
          },
          {
            question: "Do you help plan for growth?",
            answer:
              "Yes. We define IT strategies with your management and plan IT infrastructure extensions.",
          },
        ],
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
      text: "Tell us the number of seats and what you have today. We will plan it with you.",
    },
  },
  {
    slug: "telecom",
    name: "Telecom",
    headline: "Know what your tower can safely carry.",
    intro:
      "Tower and pole loading validation, soil testing and structural engineering for telecom sites.",
    sectors: [
      {
        slug: "tlva",
        title: "TLVA: Tower Loading Validation",
        blurb: "Tower capacity for new antennas",
        headline: "TLVA: tower loading validation for telecom sites",
        shortTitle: "TLVA",
        summary:
          "We validate and analyse whether a tower has the capacity for additional antennas, using field data and design analysis. Loading is not the weight of the antenna but its surface area.",
        points: [
          "By location: ground based tower, roof top tower, roof top pole, ground based mast",
          "By section: angular, tubular and hybrid",
          "Recommendation for extra antenna loading, or the strengthening required",
        ],
        pricingNote:
          "The price depends on the number of sites, the structure type and whether drawings are available.",
        faqs: [
          {
            question: "What is TLVA?",
            answer:
              "Tower Loading Validation Activity: a check of whether a tower has the capacity for additional antennas, using field data and design analysis.",
          },
          {
            question: "Why is loading validation needed?",
            answer:
              "Towers can collapse when antenna loading goes beyond the designed capacity.",
          },
          {
            question: "Is loading measured by the antenna's weight?",
            answer:
              "No. Loading is the surface area of the antenna, not its weight.",
          },
          {
            question: "What makes up a cell site?",
            answer:
              "A tower or other elevated structure with its foundation and steel structure, the electricity supply with backup power such as a diesel generator, and a shelter, cage or shed for the equipment. The tower carries the GSM and microwave antennas, RF cables, a lightning arrester and an aviation lamp.",
          },
          {
            question: "What happens if a tower cannot be strengthened?",
            answer:
              "We give a final recommendation: the site is blocked from further loading, or the antennas are relocated.",
          },
        ],
      },
      {
        slug: "plva",
        title: "PLVA: Pole Loading Validation",
        blurb: "Pole capacity checks",
        headline: "PLVA: pole loading validation",
        shortTitle: "PLVA",
        summary:
          "The same validation carried out for poles, including tubular roof top poles, before additional antennas are installed.",
        points: ["Capacity check before new antennas", "Strengthening recommended where needed"],
        pricingNote:
          "The price depends on the number of sites, the pole type and whether drawings are available.",
        faqs: [
          {
            question: "How is PLVA different from TLVA?",
            answer:
              "It is the same validation, carried out for poles instead of towers.",
          },
          {
            question: "Which poles do you check?",
            answer:
              "Telecom poles, including tubular roof top poles, before additional antennas are installed.",
          },
        ],
      },
      {
        slug: "soil-testing",
        title: "Soil Testing",
        blurb: "Geo-technical site investigation",
        headline: "Soil testing for telecom tower foundations",
        summary:
          "Geo-technical investigation at the site, to support foundation design and checks.",
        points: ["Site soil investigation", "Input for foundation design and validation"],
        faqs: [
          {
            question: "Why is soil testing needed?",
            answer:
              "It supports foundation design and checks at the site.",
          },
          {
            question: "What is a geo-technical investigation?",
            answer:
              "An investigation of the soil at the site, used as input for foundation design and validation.",
          },
        ],
      },
      {
        slug: "structural-engineering",
        title: "Structural Engineering",
        blurb: "Analysis and strengthening design",
        headline: "Structural engineering for towers and poles",
        shortTitle: "Structural",
        summary:
          "Structural analysis and strengthening design for towers, poles and the buildings that carry them.",
        points: ["Structural analysis", "Strengthening design and drawings"],
        faqs: [
          {
            question: "What do you deliver?",
            answer:
              "Structural analysis, and strengthening design and drawings where strengthening is needed.",
          },
          {
            question: "Which structures do you cover?",
            answer:
              "Towers, poles and the buildings that carry them.",
          },
        ],
      },
      {
        slug: "non-destructive-testing",
        title: "Non-Destructive Testing",
        blurb: "Testing without damage",
        headline: "Non-destructive testing of foundations and buildings",
        shortTitle: "NDT",
        summary: "Testing of foundations and buildings without damaging the structure.",
        points: ["Foundation and building assessment", "Reports to support strengthening design"],
        faqs: [
          {
            question: "What is non-destructive testing?",
            answer:
              "Testing of foundations and buildings without damaging the structure.",
          },
          {
            question: "How are the results used?",
            answer:
              "The reports support strengthening design.",
          },
        ],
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
      text: "Send us the site type and location. We will tell you what a validation involves.",
    },
  },
];
