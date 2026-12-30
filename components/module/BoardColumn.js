import { Draggable, Droppable } from "@hello-pangea/dnd";
import { FiPlus } from "react-icons/fi";

import { useAppData } from "../../context/AppData";
import GlassCard from "../element/GlassCard";
import TaskMenu from "./TaskMenu";

function BoardColumn({ status, tasks, isFiltered, className = "" }) {
  const { newTask } = useAppData();

  return (
    <GlassCard
      as="section"
      variant="flat"
      aria-label={status.title}
      className={`flex-col bg-gradient-to-b to-white/25 p-3 ${status.tint} ${className}`}
    >
      <div className="flex items-center gap-2.5 px-2 pb-2">
        <span
          className={`h-2.5 w-2.5 shrink-0 rounded-full ${status.dot}`}
          aria-hidden="true"
        />
        <h2 className="font-bold">{status.title}</h2>
        <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-xs font-bold tabular-nums">
          {tasks.length}
        </span>
        <button
          type="button"
          aria-label={`Add task to ${status.title}`}
          onClick={() => newTask(status.id)}
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-white/80"
        >
          <FiPlus className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <Droppable droppableId={status.id}>
        {(drop, { isDraggingOver }) => (
          <div
            ref={drop.innerRef}
            {...drop.droppableProps}
            className={`min-h-[10rem] flex-1 rounded-2xl p-1 transition-colors ${
              isDraggingOver ? "bg-white/50" : ""
            }`}
          >
            {!tasks.length && !isDraggingOver && (
              <p className="px-2 py-6 text-center text-sm text-ink-muted">
                {isFiltered ? "No matching tasks" : "No tasks here yet"}
              </p>
            )}
            {tasks.map((task, index) => (
              <Draggable
                key={task._id}
                draggableId={task._id}
                index={index}
                isDragDisabled={isFiltered}
              >
                {(drag, { isDragging }) => (
                  <article
                    ref={drag.innerRef}
                    {...drag.draggableProps}
                    {...drag.dragHandleProps}
                    aria-label={task.title}
                    className={`glass-soft mb-3 p-4 transition-colors ${
                      isDragging ? "!bg-white shadow-glass" : "hover:bg-white/80"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        className={`min-w-0 break-words font-semibold leading-snug ${
                          status.id === "done"
                            ? "text-ink-muted line-through"
                            : ""
                        }`}
                      >
                        {task.title}
                      </h3>
                      <TaskMenu task={task} />
                    </div>
                    {task.description && (
                      <p className="mt-1 line-clamp-2 break-words text-sm text-ink-muted">
                        {task.description}
                      </p>
                    )}
                  </article>
                )}
              </Draggable>
            ))}
            {drop.placeholder}
          </div>
        )}
      </Droppable>
    </GlassCard>
  );
}

export default BoardColumn;
