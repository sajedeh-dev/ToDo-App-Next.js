import { useEffect, useRef, useState } from "react";
import { FiEdit2, FiMoreHorizontal, FiTrash2 } from "react-icons/fi";

import { useAppData } from "../../context/AppData";
import { STATUSES } from "../../utils/statuses";

// Room the open menu needs, including the bottom navigation on phones
const MENU_SPACE = 360;

const ITEM =
  "flex min-h-[40px] w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold hover:bg-pastel-lilac/40";

function TaskMenu({ task }) {
  const { moveTask, editTask, askDelete } = useAppData();
  const [isOpen, setIsOpen] = useState(false);
  const [opensUp, setOpensUp] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const outsideHandler = (e) => {
      if (!menuRef.current?.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", outsideHandler);
    return () => document.removeEventListener("pointerdown", outsideHandler);
  }, [isOpen]);

  const toggleHandler = () => {
    const { top, bottom } = buttonRef.current.getBoundingClientRect();
    setOpensUp(window.innerHeight - bottom < MENU_SPACE && top > MENU_SPACE);
    setIsOpen(!isOpen);
  };

  const choose = (action) => {
    // Focus the button first so dialogs return focus to it
    buttonRef.current.focus();
    setIsOpen(false);
    action();
  };

  // The card is rendered again in its new column, so find its button there
  const moveHandler = (status) =>
    choose(() => {
      moveTask(task, status);
      setTimeout(
        () => document.getElementById(`task-menu-${task._id}`)?.focus(),
        50
      );
    });

  // Tabbing out closes the menu
  const blurHandler = (e) => {
    if (e.relatedTarget && !menuRef.current.contains(e.relatedTarget)) {
      setIsOpen(false);
    }
  };

  const keyHandler = (e) => {
    if (e.key !== "Escape" || !isOpen) return;
    setIsOpen(false);
    buttonRef.current.focus();
  };

  return (
    <div
      ref={menuRef}
      className="relative shrink-0"
      onKeyDown={keyHandler}
      onBlur={blurHandler}
    >
      <button
        ref={buttonRef}
        id={`task-menu-${task._id}`}
        type="button"
        aria-label={`Options for ${task.title}`}
        aria-expanded={isOpen}
        onClick={toggleHandler}
        className="-mr-2 -mt-1.5 flex h-10 w-10 items-center justify-center rounded-full text-ink-muted transition hover:bg-white hover:text-ink"
      >
        <FiMoreHorizontal className="h-5 w-5" aria-hidden="true" />
      </button>
      {isOpen && (
        <div
          className={`absolute right-0 z-20 w-52 animate-pop rounded-2xl border border-white bg-white p-2 shadow-glass ${
            opensUp ? "bottom-9" : "top-9"
          }`}
        >
          <button
            type="button"
            className={ITEM}
            onClick={() => choose(() => editTask(task))}
          >
            <FiEdit2 aria-hidden="true" /> Edit
          </button>
          {STATUSES.filter(({ id }) => id !== task.status).map(
            ({ id, title, dot }) => (
              <button
                key={id}
                type="button"
                className={ITEM}
                onClick={() => moveHandler(id)}
              >
                <span
                  className={`mx-[3px] h-2 w-2 rounded-full ${dot}`}
                  aria-hidden="true"
                />
                Move to {title}
              </button>
            )
          )}
          <button
            type="button"
            className={`${ITEM} text-danger`}
            onClick={() => choose(() => askDelete(task))}
          >
            <FiTrash2 aria-hidden="true" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default TaskMenu;
