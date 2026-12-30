import { createdAt } from "../../utils/todo";

// Tasks added on each of the last 7 days
function WeeklyActivity({ tasks }) {
  const days = [...Array(7)].map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const key = date.toDateString();
    return {
      key,
      label: date.toLocaleDateString("en", { weekday: "short" }),
      full: date.toLocaleDateString("en", { month: "long", day: "numeric" }),
      count: tasks.filter(
        (task) => new Date(createdAt(task)).toDateString() === key
      ).length,
    };
  });
  const max = Math.max(...days.map(({ count }) => count), 1);

  return (
    <ul className="flex min-h-[11rem] flex-1 gap-2">
      {days.map(({ key, label, full, count }) => (
        <li
          key={key}
          title={`${full}: ${count} added`}
          className="flex flex-1 flex-col items-center gap-1.5 text-xs"
        >
          <span className="flex w-full flex-1 flex-col items-center justify-end gap-1">
            <span className="font-bold tabular-nums">{count || ""}</span>
            <span
              className="w-full max-w-[1.5rem] origin-bottom animate-grow rounded-t bg-gradient-to-t from-brand to-[#9B7BEA]"
              style={{ height: count ? `${(count / max) * 80}%` : "2px" }}
            />
          </span>
          <span className="text-ink-muted">{label}</span>
        </li>
      ))}
    </ul>
  );
}

export default WeeklyActivity;
