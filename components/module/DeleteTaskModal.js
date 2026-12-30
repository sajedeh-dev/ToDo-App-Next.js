import { useState } from "react";
import Button from "../element/Button";
import Modal from "../element/Modal";

function DeleteTaskModal({ task, onDelete, onClose }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const deleteHandler = async () => {
    setIsDeleting(true);
    await onDelete();
    setIsDeleting(false);
  };

  return (
    <Modal title="Delete this task?" onClose={onClose}>
      <p className="break-words text-ink-muted">
        “{task.title}” will be removed for good.
      </p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>
          Keep it
        </Button>
        <Button variant="danger" onClick={deleteHandler} disabled={isDeleting}>
          {isDeleting ? "Deleting..." : "Delete task"}
        </Button>
      </div>
    </Modal>
  );
}

export default DeleteTaskModal;
