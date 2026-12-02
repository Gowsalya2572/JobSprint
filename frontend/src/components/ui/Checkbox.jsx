import { useId } from "react";

export default function Checkbox({
  label,
  description,
  error,
  id,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const checkboxId = id || generatedId;

  return (
    <div className={`space-y-1 ${className}`}>
      <div className="flex items-start gap-2.5">
        <input
          id={checkboxId}
          type="checkbox"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${checkboxId}-error` : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800"
          {...props}
        />
        <div>
          {label && (
            <label htmlFor={checkboxId} className="cursor-pointer text-sm font-medium text-slate-700 dark:text-slate-200">
              {label}
            </label>
          )}
          {description && <p className="text-xs text-slate-500">{description}</p>}
        </div>
      </div>
      {error && <p id={`${checkboxId}-error`} role="alert" className="text-xs text-red-600">{error}</p>}
    </div>
  );
}