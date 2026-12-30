import { STATUSES } from "../../utils/statuses";
import GlassCard from "../element/GlassCard";
import StatusBadge from "../element/StatusBadge";
import { Cube, Ring, Sphere } from "../element/GlassShapes";

const SAMPLE = {
  todo: ["Plan the week", "Book the dentist"],
  inProgress: ["Write the report"],
  review: ["Check the budget"],
  done: ["Send invoices", "Water the plants"],
};

// Static picture of the board for the landing page
function BoardPreview() {
  return (
    <div
      role="img"
      aria-label="Preview of a task board with four stages: Todo, In Progress, Review and Done"
      className="relative mx-auto w-full max-w-xl"
    >
      <Sphere className="absolute -right-5 -top-10 h-24 w-24 animate-float sm:-right-10 sm:h-32 sm:w-32" />
      <Cube className="absolute -bottom-9 -left-4 z-10 h-20 w-20 animate-float [animation-delay:-3s] sm:-left-10 sm:h-28 sm:w-28" />
      <Ring className="absolute -bottom-16 right-4 z-10 h-20 w-20 animate-float [animation-delay:-5s] sm:h-24 sm:w-24" />

      <GlassCard className="relative p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {STATUSES.map(({ id }) => (
            <div key={id} className="space-y-2.5">
              <StatusBadge status={id} />
              {SAMPLE[id].map((title) => (
                <GlassCard
                  key={title}
                  variant="soft"
                  className={`px-4 py-3 text-sm font-semibold ${
                    id === "done" ? "text-ink-muted line-through" : ""
                  }`}
                >
                  {title}
                </GlassCard>
              ))}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

export default BoardPreview;
