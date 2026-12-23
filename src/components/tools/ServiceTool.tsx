import { AmcBuilder } from "@/components/tools/AmcBuilder";
import { CameraPicker } from "@/components/tools/CameraPicker";
import { DiallerToggle } from "@/components/tools/DiallerToggle";
import { EmailMovePicker } from "@/components/tools/EmailMovePicker";
import { LicencePicker } from "@/components/tools/LicencePicker";
import { OfficePlanner } from "@/components/tools/OfficePlanner";
import { GradeScale } from "@/components/tools/GradeScale";
import { LaptopMatcher } from "@/components/tools/LaptopMatcher";
import { LaptopMarquee } from "@/components/LaptopMarquee";
import { MessagePhone, type Channel } from "@/components/tools/MessagePhone";
import { RentalBuilder } from "@/components/tools/RentalBuilder";
import { TowerExplorer } from "@/components/tools/TowerExplorer";

interface ServiceToolProps {
  service: string;
  fallback: { phone: { display: string; href: string }; email: string };
}

const MESSAGING: Record<string, Channel> = {
  "whatsapp-business-api": "whatsapp",
  "rcs-messaging": "rcs",
  "bulk-sms": "sms",
};

const ALARM_STEPS = [
  { title: "A sensor notices", text: "A door contact or motion sensor picks up a door opening or movement after you have set the alarm." },
  { title: "The panel reacts", text: "The control panel receives the signal at once and triggers the alarm." },
  { title: "The siren sounds", text: "A loud siren goes off to scare off intruders and alert people nearby." },
];

const ALARM_PARTS = ["Control panel", "Door and shutter contacts", "Motion sensors", "Siren", "Keypad or remote"];

const BIOMETRIC_OPTIONS = [
  {
    title: "Fingerprint",
    points: ["Familiar and quick for staff", "Works well at a reception or attendance point", "Needs a clean, dry finger to read well"],
  },
  {
    title: "Face recognition",
    points: ["Touch-free: nothing to press", "Quick for many staff arriving together", "Works best with steady lighting at the entrance"],
  },
];

const WHATSAPP_SETUP = [
  { title: "Verification", text: "We prepare your business details and documents and take you through Meta's business verification." },
  { title: "Templates", text: "We write your message templates with you and submit them for approval." },
  { title: "Go live", text: "We connect the number, set up automated replies and show your team how to send." },
];

/**
 * The interactive section a service page gets, if it has one.
 * New tools are added here, keyed by service slug.
 */
export function ServiceTool({ service, fallback }: ServiceToolProps) {
  const channel = MESSAGING[service];
  if (channel) {
    return (
      <>
        <ToolSection id="demo" title="See it on a phone" lead="The same reminder, sent by SMS, RCS and WhatsApp. See how each one arrives.">
          <MessagePhone initial={channel} />
        </ToolSection>
        {channel === "whatsapp" ? (
          <section className="section" aria-labelledby="setup-title">
            <div className="wrap">
              <div className="section-head">
                <h2 id="setup-title" className="title">
                  We set it up <span className="accent">for you</span>
                </h2>
                <p className="lead">Going live takes three steps, and we take you through each one.</p>
              </div>
              <ol className="grid gap-4 md:grid-cols-3">
                {WHATSAPP_SETUP.map((step, index) => (
                  <li key={step.title} data-reveal-item className="card p-7">
                    <span className="grid size-10 place-items-center rounded-full bg-brand-strong font-display text-lg font-bold text-white">
                      {index + 1}
                    </span>
                    <h3 className="heading mt-5">{step.title}</h3>
                    <p className="mt-2 text-muted">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}
      </>
    );
  }

  switch (service) {
    case "tlva":
    case "plva":
    case "soil-testing":
    case "structural-engineering":
    case "non-destructive-testing":
      return (
        <ToolSection id="explore" title="What a validation checks" lead="Tap a part of the tower to see what we check there and what we need from you.">
          <TowerExplorer />
        </ToolSection>
      );
    case "call-centre-dialler":
      return (
        <ToolSection id="compare" title="Cloud or on-premises?" lead="Switch between the two to see how each one connects and what you need.">
          <DiallerToggle />
        </ToolSection>
      );
    case "zoho":
      return (
        <ToolSection id="move" title="Where is your email now?" lead="Pick your starting point to see how we move you to Zoho Mail.">
          <EmailMovePicker fallback={fallback} />
        </ToolSection>
      );
    case "antivirus":
      return (
        <ToolSection id="licence" title="Find the right licence" lead="Tell us how many computers you have, and we'll suggest the right product and send a quote.">
          <LicencePicker fallback={fallback} />
        </ToolSection>
      );
    case "new-office-it-infra":
    case "networking":
    case "firewall":
      return (
        <ToolSection id="plan" title="Plan your office IT" lead="Tell us the size of the office and what it needs, and we'll turn it into a rough plan.">
          <OfficePlanner service={service === "networking" ? "Networking" : service === "firewall" ? "Firewall" : "New Office IT Infra"} fallback={fallback} />
        </ToolSection>
      );
    case "it-amc":
      return (
        <ToolSection id="build" title="Build your AMC" lead="List what needs looking after and how often we should visit.">
          <AmcBuilder fallback={fallback} />
        </ToolSection>
      );
    case "cctv":
      return (
        <ToolSection id="plan" title="How many cameras do I need?" lead="Answer five quick questions to get an estimate for your CCTV setup.">
          <CameraPicker fallback={fallback} />
        </ToolSection>
      );
    case "security-alarm":
      return (
        <ToolSection id="how" title="How an alarm protects you" lead="When the alarm is set, this is what happens if someone breaks in.">
          <ol className="grid gap-4 md:grid-cols-3">
            {ALARM_STEPS.map((step, index) => (
              <li key={step.title} data-reveal-item className="card p-7">
                <span className="grid size-10 place-items-center rounded-full bg-brand-strong font-display text-lg font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="heading mt-5">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 font-semibold">A typical kit includes:</span>
            {ALARM_PARTS.map((part) => (
              <span key={part} className="pill">
                {part}
              </span>
            ))}
          </div>
        </ToolSection>
      );
    case "biometric":
      return (
        <ToolSection id="choose" title="Fingerprint or face?" lead="Both work for attendance and door access. Here is how they differ.">
          <div className="grid gap-4 md:grid-cols-2">
            {BIOMETRIC_OPTIONS.map((option) => (
              <article key={option.title} data-reveal-item className="card p-7">
                <h3 className="heading">{option.title}</h3>
                <ul className="mt-4 grid gap-2.5">
                  {option.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-muted">
                      <span className="mt-2 size-1.5 flex-none rounded-full bg-brand" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </ToolSection>
      );
    case "it-rentals":
      return (
        <>
          <LaptopMarquee offer="rent" />
          <ToolSection id="build" title="Build your rental" lead="Pick what you need. It takes less than a minute, and we'll reply with a quote.">
            <RentalBuilder fallback={fallback} />
          </ToolSection>
        </>
      );
    case "refurbished-laptops":
      return (
        <>
          <LaptopMarquee offer="buy" />
          <ToolSection id="match" title="Find the right laptop" lead="Three taps, and we'll send you matching laptops from our stock, with prices.">
            <LaptopMatcher fallback={fallback} />
          </ToolSection>
          <section className="section" aria-labelledby="grades-title">
            <div className="wrap">
              <div className="section-head">
                <h2 id="grades-title" className="title">
                  What <span className="accent">A++ and A+</span> mean
                </h2>
                <p className="lead">Refurbished laptops are sold in grades. We stock only the top two: A++ and A+.</p>
              </div>
              <GradeScale />
            </div>
          </section>
        </>
      );
    default:
      return null;
  }
}

function ToolSection({ id, title, lead, children }: { id: string; title: string; lead: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section scroll-mt-20 bg-soft" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${id}-title`} className="title">
            {title}
          </h2>
          <p className="lead">{lead}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
