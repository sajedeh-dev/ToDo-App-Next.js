import { STATUSES } from "../../utils/statuses";

const RADIUS = 40;
const LENGTH = 2 * Math.PI * RADIUS;
const GAP = 2.5;

// Share of tasks per stage. The legend carries the exact numbers.
function ProgressDonut({ counts, total }) {
  const donePercent = total ? Math.round((counts.done / total) * 100) : 0;
  let offset = 0;

  const arcs = STATUSES.filter(({ id }) => counts[id]).map((status) => {
    const size = (counts[status.id] / total) * LENGTH;
    const arc = { ...status, size, offset };
    offset += size;
    return arc;
  });

  return (
    <div className="flex flex-1 flex-wrap items-center justify-center gap-x-8 gap-y-5">
      <div className="relative h-48 w-48 shrink-0">
        <svg viewBox="0 0 100 100" className="-rotate-90" aria-hidden="true">
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            strokeWidth="11"
            className="stroke-white/70"
          />
          {arcs.map(({ id, title, stroke, size, offset: start }) => (
            <circle
              key={id}
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              strokeWidth="11"
              strokeDasharray={`${
                arcs.length > 1 ? Math.max(size - GAP, 1) : size
              } ${LENGTH}`}
              strokeDashoffset={-start}
              className={`transition-all hover:[stroke-width:14] ${stroke}`}
            >
              <title>{`${title}: ${counts[id]} of ${total}`}</title>
            </circle>
          ))}
        </svg>
        <p className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold">{donePercent}%</span>
          <span className="text-sm text-ink-muted">done</span>
        </p>
      </div>
      <ul className="min-w-[10rem] flex-1 divide-y divide-white/80">
        {STATUSES.map(({ id, title, dot }) => (
          <li key={id} className="flex items-center gap-3 py-2 text-sm">
            <span
              className={`h-2.5 w-2.5 rounded-full ${dot}`}
              aria-hidden="true"
            />
            {title}
            <span className="ml-auto font-bold tabular-nums">
              {counts[id]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProgressDonut;
