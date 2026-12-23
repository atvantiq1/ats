import type { SiteContent } from "@/content/types";

const STEP_ICONS: Record<string, string[]> = {
  Supply: ["M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z", "M3 7.5l9 4.5 9-4.5", "M12 12v9"],
  "Set up": ["M14.5 6.5a4 4 0 0 0-5.4 5L3.5 17v3.5H7l5.5-5.6a4 4 0 0 0 5-5.4l-2.6 2.6-2.4-.6-.6-2.4z"],
  Support: ["M4 13a8 8 0 0 1 16 0", "M4 13v4a2 2 0 0 0 2 2h1v-6H4", "M20 13v4a2 2 0 0 1-2 2h-1v-6h3"],
};

/** How every job runs, from first order to after handover, on the deep navy band. */
export function Approach({ steps }: { steps: SiteContent["approach"] }) {
  return (
    <section className="bg-navy py-[clamp(4rem,8vw,6.5rem)] text-white" aria-labelledby="approach-title">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <h2 id="approach-title" className="title text-white">
            One team from <span className="text-sky">order to upkeep.</span>
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg text-white/80">
            The same people supply, install and look after what you buy, so you never chase three vendors.
          </p>
        </div>
        <ol className="relative grid gap-8">
          <span className="absolute bottom-6 left-6 top-6 w-0.5 bg-white/15" aria-hidden="true" />
          {steps.map((step) => (
            <li key={step.title} data-reveal-item className="relative flex gap-5">
              <span className="relative grid size-12 flex-none place-items-center rounded-full bg-sky text-navy">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {(STEP_ICONS[step.title] ?? []).map((d) => (
                    <path key={d} d={d} />
                  ))}
                </svg>
              </span>
              <span className="pt-1.5">
                <span className="block font-display text-2xl font-bold">{step.title}</span>
                <span className="mt-1 block text-white/80">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
