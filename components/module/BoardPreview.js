import { FiCheck, FiMousePointer } from "react-icons/fi";

import { STATUSES } from "../../utils/statuses";
import { useTilt } from "../../utils/useTilt";
import GlassCard from "../element/GlassCard";
import { GlassCalendar, GlassCheck, GlassClock } from "../element/GlassObjects";
import StatusBadge from "../element/StatusBadge";

const SAMPLE = {
  todo: "Plan the week",
  inProgress: "Write the report",
  review: "Check budget",
  done: "Send invoices",
};

const TASK = "h-11 truncate px-4 text-sm font-semibold leading-[2.75rem]";

// Living picture of the board: one task travels from Todo to Done.
// Without animation it rests in Done, checked off.
function BoardPreview() {
  const tiltRef = useTilt();

  return (
    <div
      role="img"
      aria-label="Preview of a task board: a task moves from Todo through In Progress and Review to Done"
      className="pointer-events-none mx-auto w-full max-w-xl [perspective:1100px]"
    >
      <div
        ref={tiltRef}
        className="transition-transform duration-300 ease-out [transform-style:preserve-3d]"
      >
        <div className="relative animate-sway [transform-style:preserve-3d]">
          <GlassCard className="p-4 sm:p-6">
            <div className="relative grid grid-cols-2 gap-[--gap] [--gap:1rem]">
              {STATUSES.map(({ id }) => (
                <div key={id} className="space-y-2.5">
                  <StatusBadge status={id} />
                  <GlassCard
                    variant="soft"
                    className={`${TASK} ${
                      id === "done" ? "text-ink-muted line-through" : ""
                    }`}
                  >
                    {SAMPLE[id]}
                  </GlassCard>
                  <div className="h-11 rounded-2xl border border-dashed border-brand/25" />
                </div>
              ))}

              {/* As big as one stage, so moving by 100% lands on the next one */}
              <div className="absolute left-0 top-0 flex h-[calc((100%-var(--gap))/2)] w-[calc((100%-var(--gap))/2)] translate-x-[calc(100%+var(--gap))] translate-y-[calc(100%+var(--gap))] animate-journey items-end">
                <div
                  className={`relative w-full animate-carry rounded-2xl bg-white shadow-glass ${TASK} !overflow-visible`}
                >
                  <span className="relative">
                    Ship it
                    <span className="absolute inset-x-0 top-1/2 h-0.5 origin-left animate-strike bg-ink" />
                  </span>
                  <span className="absolute right-3 top-2.5 flex h-6 w-6 animate-stamp items-center justify-center rounded-full bg-status-done text-white">
                    <FiCheck className="h-4 w-4" />
                  </span>
                  <FiMousePointer className="absolute -bottom-2 right-8 h-5 w-5 animate-grab fill-white text-ink opacity-0" />
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="absolute -right-4 -top-14 [transform:translateZ(60px)] sm:-right-4 sm:-top-14 lg:-top-9 min-[1360px]:-right-14">
            <GlassClock className="h-20 w-20 animate-float drop-shadow-object sm:h-28 sm:w-28" />
          </div>
          <div className="absolute -bottom-14 -left-3 [transform:translateZ(50px)] sm:-bottom-16 sm:-left-3 lg:-left-12">
            <GlassCalendar className="h-20 w-20 animate-float drop-shadow-object [animation-delay:-3s] sm:h-28 sm:w-28" />
          </div>
          <div className="absolute -bottom-14 -right-3 [transform:translateZ(80px)] sm:-bottom-[5.5rem] sm:-right-3 min-[1360px]:-right-12">
            <GlassCheck className="h-20 w-20 animate-float drop-shadow-object [animation-delay:-5s] sm:h-28 sm:w-28" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BoardPreview;
