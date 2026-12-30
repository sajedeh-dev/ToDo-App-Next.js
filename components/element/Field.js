import { useId } from "react";

// Labelled input. Use as="textarea" or as="select" for the other controls.
function Field({ as: Tag = "input", label, className = "", ...props }) {
  const id = useId();

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-ink"
      >
        {label}
      </label>
      <Tag
        id={id}
        className={`block w-full border border-ink-muted/60 bg-white/70 px-4 py-2.5 text-base text-ink transition placeholder:text-ink-muted focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/40 ${
          Tag === "textarea" ? "h-28 resize-none rounded-2xl" : "rounded-full"
        }`}
        {...props}
      />
    </div>
  );
}

export default Field;
