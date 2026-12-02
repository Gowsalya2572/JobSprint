export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = false,
  color = "bg-indigo-600",
  size = "md",
  className = "",
}) {
  const safeMax = max > 0 ? max : 100;
  const percentage = Math.min(100, Math.max(0, (value / safeMax) * 100));
  const heights = { sm: "h-1.5", md: "h-2.5", lg: "h-4" };

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          {label && <span className="font-medium text-slate-700 dark:text-slate-200">{label}</span>}
          {showValue && <span className="text-slate-500">{Math.round(percentage)}%</span>}
        </div>
      )}

      <div
        className={`w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700 ${heights[size] ?? heights.md}`}
        role="progressbar"
        aria-label={label || "Progress"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percentage)}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}