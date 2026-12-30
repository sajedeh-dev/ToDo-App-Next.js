// Single source for task statuses, in board order
export const STATUSES = [
  {
    id: "todo",
    title: "Todo",
    dot: "bg-status-todo",
    stroke: "stroke-status-todo",
    tint: "from-pastel-peach/70",
  },
  {
    id: "inProgress",
    title: "In Progress",
    dot: "bg-status-inProgress",
    stroke: "stroke-status-inProgress",
    tint: "from-pastel-sky/90",
  },
  {
    id: "review",
    title: "Review",
    dot: "bg-status-review",
    stroke: "stroke-status-review",
    tint: "from-pastel-orchid/70",
  },
  {
    id: "done",
    title: "Done",
    dot: "bg-status-done",
    stroke: "stroke-status-done",
    tint: "from-pastel-lilac/80",
  },
];

export const STATUS_IDS = STATUSES.map((status) => status.id);
