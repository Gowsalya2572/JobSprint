export default function Skeleton({
  className = "",
  width,
  height,
  rounded = "rounded-lg",
}) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-slate-200 dark:bg-slate-700 ${rounded} ${className}`}
      style={{ width, height }}
    />
  );
}

export function SkeletonText({ lines = 3, className = "" }) {
  return (
    <div className={`space-y-2 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          height="12px"
          width={index === lines - 1 ? "65%" : "100%"}
          rounded="rounded"
        />
      ))}
    </div>
  );
}