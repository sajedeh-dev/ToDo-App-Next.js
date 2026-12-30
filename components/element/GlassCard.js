const variants = {
  panel: "glass",
  strong: "glass-strong",
  flat: "glass-flat",
  soft: "glass-soft",
};

function GlassCard({
  as: Tag = "div",
  variant = "panel",
  className = "",
  ...props
}) {
  return <Tag className={`${variants[variant]} ${className}`} {...props} />;
}

export default GlassCard;
