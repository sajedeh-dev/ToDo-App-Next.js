function Avatar({ profile, className = "h-11 w-11 text-sm" }) {
  const initials =
    [profile?.name, profile?.lastName]
      .filter(Boolean)
      .map((word) => word[0])
      .join("") ||
    profile?.email?.[0] ||
    "";

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-brand-gradient font-bold uppercase text-white shadow-soft ${className}`}
    >
      {initials}
    </span>
  );
}

export default Avatar;
