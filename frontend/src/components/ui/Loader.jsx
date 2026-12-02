export default function Loader({
  label = "Loading...",
  size = "md",
  className = "",
}) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-2",
    lg: "h-9 w-9 border-[3px]",
  };

  return (
    <div className={`inline-flex items-center gap-2 text-sm text-slate-500 ${className}`} role="status">
      <span
        className={`animate-spin rounded-full border-indigo-600 border-t-transparent ${sizes[size] ?? sizes.md}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}