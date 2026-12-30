import { useState } from "react";
import { STATUSES } from "../../utils/statuses";
import Button from "../element/Button";
import Field from "../element/Field";
import Modal from "../element/Modal";

// Creates a task in `status`, or edits `task` when one is given
function TaskModal({ task, status, onSave, onClose }) {
  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    status: task?.status || status,
  });
  const [isSaving, setIsSaving] = useState(false);

  const changeHandler = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(form);
    setIsSaving(false);
  };

  return (
    <Modal title={task ? "Edit task" : "New task"} onClose={onClose}>
      <form onSubmit={submitHandler} className="space-y-5">
        <Field
          label="Title"
          name="title"
          required
          placeholder="What needs doing?"
          value={form.title}
          onChange={changeHandler}
        />
        <Field
          as="textarea"
          label="Description (optional)"
          name="description"
          placeholder="Add details"
          value={form.description}
          onChange={changeHandler}
        />
        <fieldset>
          <legend className="mb-1.5 text-sm font-semibold">Stage</legend>
          <div className="grid grid-cols-2 gap-2">
            {STATUSES.map(({ id, title, dot }) => (
              <label
                key={id}
                className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-2xl border border-white/80 bg-white/60 px-4 text-sm font-semibold transition hover:bg-white focus-within:ring-2 focus-within:ring-brand has-[:checked]:border-brand has-[:checked]:bg-white"
              >
                <input
                  type="radio"
                  name="status"
                  value={id}
                  checked={form.status === id}
                  onChange={changeHandler}
                  className="sr-only"
                />
                <span
                  className={`h-2.5 w-2.5 rounded-full ${dot}`}
                  aria-hidden="true"
                />
                {title}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex justify-end gap-3 pt-1">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? "Saving..." : task ? "Save changes" : "Add task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default TaskModal;
