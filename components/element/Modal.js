import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

const FOCUSABLE =
  "a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled)";

// Rendered in <body>: a glass (backdrop-filter) parent would trap position: fixed.
function Modal({ title, onClose, children }) {
  const titleId = useId();
  const dialogRef = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    const dialog = dialogRef.current;
    (dialog.querySelector(FOCUSABLE) || dialog).focus();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
      opener?.focus?.();
    };
  }, []);

  const keyHandler = (e) => {
    if (e.key === "Escape") onClose();
    if (e.key !== "Tab") return;

    // Keep Tab inside the dialog
    const items = dialogRef.current.querySelectorAll(FOCUSABLE);
    if (!items.length) return e.preventDefault();
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex animate-fade items-center justify-center bg-ink/30 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={keyHandler}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="glass-strong animate-pop max-h-full w-full max-w-md overflow-y-auto p-6 sm:p-8"
      >
        <h2 id={titleId} className="mb-5 text-xl font-bold text-ink">
          {title}
        </h2>
        {children}
      </div>
    </div>,
    document.body
  );
}

export default Modal;
