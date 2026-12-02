import { useId } from "react";
import { ChevronDown } from "lucide-react";

export default function Select({
  label,
  options = [],
  error,
  hint,
  id,
  placeholder = "Select an option",
  className = "",
  wrapperClassName = "",
  ...props
}) {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div className={`w-full space-y-1.5 ${wrapperClassName}`}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          {label}
          {props.required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
          className={`w-full appearance-none rounded-lg border bg-white px-3 py-2.5 pr-9 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white ${
            error ? "border-red-500" : "border-slate-300"
          } ${className}`}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => {
            const item = typeof option === "string"
              ? { label: option, value: option }
              : option;

            return (
              <option key={item.value} value={item.value} disabled={item.disabled}>
                {item.label}
              </option>
            );
          })}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
      </div>

      {error && <p id={`${selectId}-error`} role="alert" className="text-xs text-red-600">{error}</p>}
      {!error && hint && <p id={`${selectId}-hint`} className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}