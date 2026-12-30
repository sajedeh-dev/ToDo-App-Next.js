import { STATUSES } from "../../utils/statuses";

function StatusBadge({ status }) {
  const item = STATUSES.find(({ id }) => id === status);
  if (!item) return null;

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-3 py-1 text-xs font-semibold text-ink">
      <span className={`h-2 w-2 rounded-full ${item.dot}`} aria-hidden="true" />
      {item.title}
    </span>
  );
}

export default StatusBadge;
