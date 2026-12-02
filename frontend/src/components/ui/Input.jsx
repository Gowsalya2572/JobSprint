import { forwardRef, useId } from "react";

const Input = forwardRef(function Input(
  {
    label,
    error,
    hint,
    id,
    className = "",
    wrapperClassName = "",
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className={`w-full space-y-1.5 ${wrapperClassName}`}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          {label}
          {props.required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <input
        ref={ref}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:disabled:bg-slate-800 ${
          error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : "border-slate-300"
        } ${className}`}
        {...props}
      />

      {error && <p id={errorId} role="alert" className="text-xs text-red-600">{error}</p>}
      {!error && hint && <p id={hintId} className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
});

export default Input;