import Head from "next/head";
import { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";

import { useAppData } from "../../context/AppData";
import { STATUSES } from "../../utils/statuses";
import LoadState from "../element/LoadState";
import BoardColumn from "../module/BoardColumn";
import { APP_NAME } from "../../utils/site";

function BoardPage() {
  const { todos, state, retry, query, moveTask } = useAppData();
  const [activeTab, setActiveTab] = useState("todo"); // small screens only

  const search = query.trim().toLowerCase();
  const visible = (id) =>
    todos[id].filter(({ title, description }) =>
      `${title} ${description || ""}`.toLowerCase().includes(search)
    );

  const dragEndHandler = ({ source, destination }) => {
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;
    const task = todos[source.droppableId][source.index];
    moveTask(task, destination.droppableId, destination.index);
  };

  return (
    <>
      <Head>
        <title>{`Board | ${APP_NAME}`}</title>
      </Head>
      <h1 className="mb-5 font-display text-4xl sm:text-5xl">Your board</h1>

      {state !== "ready" ? (
        <LoadState state={state} onRetry={retry} />
      ) : (
        <>
          <div
            role="group"
            aria-label="Choose a stage"
            className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 md:hidden"
          >
            {STATUSES.map(({ id, title }) => (
              <button
                key={id}
                type="button"
                aria-pressed={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`min-h-[44px] shrink-0 rounded-full px-4 text-sm font-semibold transition ${
                  activeTab === id
                    ? "bg-brand-gradient text-white shadow-soft"
                    : "border border-white/80 bg-white/55"
                }`}
              >
                {title} {visible(id).length}
              </button>
            ))}
          </div>

          <DragDropContext onDragEnd={dragEndHandler}>
            <div className="grid gap-4 md:grid-cols-2 xl:min-h-[calc(100vh-15rem)] xl:grid-cols-4">
              {STATUSES.map((status) => (
                <BoardColumn
                  key={status.id}
                  status={status}
                  tasks={visible(status.id)}
                  isFiltered={!!search}
                  className={
                    activeTab === status.id ? "flex" : "hidden md:flex"
                  }
                />
              ))}
            </div>
          </DragDropContext>
        </>
      )}
    </>
  );
}

export default BoardPage;
