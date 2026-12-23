import { conditionGrades } from "@/content/tools";

const ROWS = [
  { key: "body", label: "Body" },
  { key: "screen", label: "Screen" },
  { key: "battery", label: "Battery" },
  { key: "keyboard", label: "Keyboard" },
] as const;

/** What each refurbished grade means, best first, with the grades we stock highlighted. */
export function GradeScale() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {conditionGrades.map((grade) => (
        <article
          key={grade.grade}
          data-reveal-item
          className={`card p-6 ${grade.stocked ? "border-brand-strong ring-1 ring-brand-strong" : "opacity-85"}`}
        >
          <div className="flex items-center justify-between">
            <p className={`font-display text-4xl font-extrabold ${grade.stocked ? "text-brand-strong" : "text-muted"}`}>
              {grade.grade}
            </p>
            {grade.stocked ? <span className="pill">What we sell</span> : <span className="chip">Not stocked</span>}
          </div>
          <dl className="mt-5 grid gap-3 text-[0.9375rem]">
            {ROWS.map((row) => (
              <div key={row.key}>
                <dt className="font-semibold">{row.label}</dt>
                <dd className="text-muted">{grade[row.key]}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}
