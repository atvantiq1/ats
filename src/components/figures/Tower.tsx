import { slice } from "./slice";

const WIDTH = 240;
const TOP_Y = 70;
const BASE_Y = 540;
const TOP_HALF = 20;
const BASE_HALF = 92;
const COURSES = 8;
const CENTRE = WIDTH / 2;

interface Course {
  d: string;
}

/** Half-width of the tower at a given height: it tapers evenly from base to top. */
function halfWidthAt(y: number): number {
  const t = (y - TOP_Y) / (BASE_Y - TOP_Y);
  return TOP_HALF + (BASE_HALF - TOP_HALF) * t;
}

/** Courses from the ground up; taller at the base, as on a real lattice tower. */
function buildCourses(): Course[] {
  const weights = Array.from({ length: COURSES }, (_, i) => COURSES + 2 - i);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const courses: Course[] = [];
  let bottom = BASE_Y;

  for (const weight of weights) {
    const top = bottom - ((BASE_Y - TOP_Y) * weight) / total;
    const lower = halfWidthAt(bottom);
    const upper = halfWidthAt(top);
    const [bl, br, tl, tr] = [CENTRE - lower, CENTRE + lower, CENTRE - upper, CENTRE + upper];
    courses.push({
      d: [
        `M${bl} ${bottom}L${tl} ${top}`, // left leg
        `M${br} ${bottom}L${tr} ${top}`, // right leg
        `M${tl} ${top}H${tr}`, // horizontal member
        `M${bl} ${bottom}L${tr} ${top}`, // bracing
        `M${br} ${bottom}L${tl} ${top}`,
      ].join(""),
    });
    bottom = top;
  }
  return courses;
}

const courses = buildCourses();

/**
 * A lattice tower that assembles course by course as it scrolls into view.
 * Without scroll-driven animation support, or with reduced motion, it is simply drawn complete.
 */
export function Tower({ className }: { className?: string }) {
  return (
    <svg
      className={`build ${className ?? ""}`}
      viewBox={`0 0 ${WIDTH} 580`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="square"
      role="img"
      aria-label="Line drawing of a lattice telecom tower with antennas at the top"
    >
      <path d={`M8 ${BASE_Y}H${WIDTH - 8}`} strokeWidth="5" />
      {courses.map((course, index) => (
        <path
          key={course.d}
          className="build-part"
          d={course.d}
          style={slice(10 + index * 4, 20 + index * 4)}
        />
      ))}
      <g className="build-part" style={slice(44, 54)}>
        <path d={`M${CENTRE} ${TOP_Y}V22`} />
        {/* Antenna panels, each held off the leg on two brackets. */}
        {[
          { y: 84, gap: 42, leg: 27 },
          { y: 168, gap: 56, leg: 40 },
        ].map((panel) => (
          <g key={panel.y}>
            <rect x={CENTRE - panel.gap - 16} y={panel.y} width="16" height="58" fill="currentColor" />
            <rect x={CENTRE + panel.gap} y={panel.y} width="16" height="58" fill="currentColor" />
            <path
              d={[14, 44]
                .map(
                  (offset) =>
                    `M${CENTRE - panel.gap} ${panel.y + offset}H${CENTRE - panel.leg}` +
                    `M${CENTRE + panel.gap} ${panel.y + offset}H${CENTRE + panel.leg}`,
                )
                .join("")}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
