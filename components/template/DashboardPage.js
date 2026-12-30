import Head from "next/head";
import Link from "next/link";
import {
  FiArrowRight,
  FiCheckCircle,
  FiColumns,
  FiInbox,
  FiPlus,
  FiZap,
} from "react-icons/fi";

import { useAppData } from "../../context/AppData";
import { STATUS_IDS } from "../../utils/statuses";
import Button from "../element/Button";
import GlassCard from "../element/GlassCard";
import LoadState from "../element/LoadState";
import StatusBadge from "../element/StatusBadge";
import ProgressDonut from "../module/ProgressDonut";
import WeeklyActivity from "../module/WeeklyActivity";
import { APP_NAME } from "../../utils/site";

const TILE =
  "group flex flex-col items-center justify-center gap-3 p-5 text-center font-bold transition hover:bg-white/80";

function StatTile({ icon: Icon, label, value, tint, chip }) {
  return (
    <GlassCard
      className={`flex items-center gap-4 bg-gradient-to-br to-white/40 p-5 ${tint}`}
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-soft ${chip}`}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <div>
        <p className="text-sm text-ink-muted">{label}</p>
        <p className="text-3xl font-bold leading-tight">{value}</p>
      </div>
    </GlassCard>
  );
}

function DashboardPage() {
  const { todos, state, retry, profile, newTask, editTask } = useAppData();

  const counts = Object.fromEntries(
    STATUS_IDS.map((id) => [id, todos[id].length])
  );
  const tasks = STATUS_IDS.flatMap((id) => todos[id]);
  const open = tasks.length - counts.done;
  // Closest to the finish line first
  const upNext = [...todos.review, ...todos.inProgress, ...todos.todo].slice(
    0,
    4
  );

  const summary = !tasks.length
    ? "Your board is empty. Add the first task to get going."
    : open
    ? `${open} ${open === 1 ? "task" : "tasks"} left to finish.`
    : "Everything is done. Enjoy the quiet.";

  return (
    <>
      <Head>
        <title>{`Home | ${APP_NAME}`}</title>
      </Head>
      <h1 className="font-display text-4xl sm:text-5xl">
        Welcome back{profile?.name ? `, ${profile.name}` : ""}!
      </h1>
      <p className="mb-6 mt-2 min-h-[1.5rem] text-ink-muted">
        {state === "ready" && summary}
      </p>

      {state !== "ready" ? (
        <LoadState state={state} onRetry={retry} />
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          <GlassCard as="section" className="flex animate-rise flex-col p-6 lg:col-span-5">
            <h2 className="mb-4 text-lg font-bold">Progress</h2>
            <ProgressDonut counts={counts} total={tasks.length} />
          </GlassCard>

          <GlassCard as="section" className="flex animate-rise flex-col p-6 [animation-delay:80ms] lg:col-span-4">
            <h2 className="mb-4 text-lg font-bold">Added this week</h2>
            <WeeklyActivity tasks={tasks} />
          </GlassCard>

          <div className="grid animate-rise gap-4 [animation-delay:160ms] sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
            <StatTile
              icon={FiInbox}
              label="Still open"
              value={open}
              tint="from-pastel-peach/80"
              chip="bg-status-todo"
            />
            <StatTile
              icon={FiZap}
              label="In progress"
              value={counts.inProgress}
              tint="from-pastel-sky"
              chip="bg-status-inProgress"
            />
            <StatTile
              icon={FiCheckCircle}
              label="Done"
              value={counts.done}
              tint="from-pastel-lilac"
              chip="bg-status-done"
            />
          </div>

          <GlassCard as="section" className="animate-rise p-6 [animation-delay:240ms] lg:col-span-9">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Up next</h2>
              <Link
                href="/board"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark hover:underline"
              >
                Open board <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
            {upNext.length ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {upNext.map((task) => (
                  <li key={task._id}>
                    <button
                      type="button"
                      onClick={() => editTask(task)}
                      className="glass-soft flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-white/90"
                    >
                      <span className="truncate font-semibold">
                        {task.title}
                      </span>
                      <span className="shrink-0">
                        <StatusBadge status={task.status} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-ink-muted">Nothing is waiting for you.</p>
                <Button onClick={() => newTask()}>Add a task</Button>
              </div>
            )}
          </GlassCard>

          <div className="grid animate-rise grid-cols-2 gap-4 [animation-delay:320ms] lg:col-span-3">
            <GlassCard as="button" onClick={() => newTask()} className={TILE}>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft transition group-hover:scale-105">
                <FiPlus className="h-6 w-6" aria-hidden="true" />
              </span>
              New task
            </GlassCard>
            <GlassCard as={Link} href="/board" className={TILE}>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-status-review text-white shadow-soft transition group-hover:scale-105">
                <FiColumns className="h-6 w-6" aria-hidden="true" />
              </span>
              Board
            </GlassCard>
          </div>
        </div>
      )}
    </>
  );
}

export default DashboardPage;
