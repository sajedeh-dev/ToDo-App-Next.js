import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

import DeleteTaskModal from "../components/module/DeleteTaskModal";
import TaskModal from "../components/module/TaskModal";
import { request } from "../utils/request";
import { STATUS_IDS } from "../utils/statuses";
import { orderAt } from "../utils/todo";

const AppDataContext = createContext(null);

export const useAppData = () => useContext(AppDataContext);

const EMPTY = Object.fromEntries(STATUS_IDS.map((id) => [id, []]));

// Todos, profile and task dialogs shared by every signed-in page
export function AppDataProvider({ children }) {
  const [todos, setTodos] = useState(EMPTY);
  const [state, setState] = useState("loading"); // loading | ready | error
  const [profile, setProfile] = useState(null);
  const [query, setQuery] = useState("");
  const [taskForm, setTaskForm] = useState(null); // { task } or { status }
  const [taskToDelete, setTaskToDelete] = useState(null);

  const fetchTodos = async () => {
    const res = await request("/api/todos");
    if (res) setTodos({ ...EMPTY, ...res.data.todos });
    setState((prev) => (res ? "ready" : prev === "ready" ? prev : "error"));
  };

  const fetchProfile = async () => {
    const res = await request("/api/profile");
    if (res) setProfile(res.data);
  };

  useEffect(() => {
    fetchTodos();
    fetchProfile();
  }, []);

  const retry = () => {
    setState("loading");
    fetchTodos();
    if (!profile) fetchProfile();
  };

  // Without an index the task goes to the end of the column
  const moveTask = async (task, status, index) => {
    const target = todos[status].filter(({ _id }) => _id !== task._id);
    const position = index ?? target.length;
    const moved = { ...task, status, order: orderAt(target, position) };
    target.splice(position, 0, moved);

    // Update the board at once, reload it if saving fails
    setTodos({
      ...todos,
      [task.status]: todos[task.status].filter(({ _id }) => _id !== task._id),
      [status]: target,
    });
    const res = await request("/api/todos", "PATCH", {
      id: task._id,
      status,
      order: moved.order,
    });
    if (!res) fetchTodos();
  };

  const saveTask = async (form) => {
    const task = taskForm.task;
    const res = task
      ? await request("/api/todos", "PATCH", { id: task._id, ...form })
      : await request("/api/todos", "POST", form);
    if (!res) return;
    setTaskForm(null);
    toast.success(task ? "Task updated" : "Task added");
    await fetchTodos();
  };

  const deleteTask = async () => {
    const res = await request("/api/todos", "DELETE", {
      id: taskToDelete._id,
    });
    if (!res) return;
    setTaskToDelete(null);
    toast.success("Task deleted");
    await fetchTodos();
    document.getElementById("main")?.focus(); // its menu button is gone
  };

  return (
    <AppDataContext.Provider
      value={{
        todos,
        state,
        retry,
        profile,
        setProfile,
        query,
        setQuery,
        moveTask,
        newTask: (status = "todo") => setTaskForm({ status }),
        editTask: (task) => setTaskForm({ task }),
        askDelete: setTaskToDelete,
      }}
    >
      {children}
      {taskForm && (
        <TaskModal
          {...taskForm}
          onSave={saveTask}
          onClose={() => setTaskForm(null)}
        />
      )}
      {taskToDelete && (
        <DeleteTaskModal
          task={taskToDelete}
          onDelete={deleteTask}
          onClose={() => setTaskToDelete(null)}
        />
      )}
    </AppDataContext.Provider>
  );
}
