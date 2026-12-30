const variants = {
  primary: "bg-brand-gradient text-white shadow-soft hover:brightness-110",
  secondary: "border border-white/80 bg-white/60 text-ink hover:bg-white/90",
  ghost: "text-ink-muted hover:bg-white/60 hover:text-ink",
  danger: "bg-danger text-white hover:brightness-110",
};

// Use as={Link} for a link that looks like a button.
function Button({
  as: Tag = "button",
  variant = "primary",
  type = Tag === "button" ? "button" : undefined,
  className = "",
  ...props
}) {
  return (
    <Tag
      type={type}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-2 text-sm font-semibold transition disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export default Button;
