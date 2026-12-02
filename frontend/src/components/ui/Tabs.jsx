import { useId, useState } from "react";

export default function Tabs({
  tabs = [],
  value,
  defaultValue,
  onChange,
  className = "",
}) {
  const generatedId = useId();
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? tabs[0]?.value
  );

  const selectedValue = value ?? internalValue;

  function selectTab(nextValue) {
    if (value === undefined) setInternalValue(nextValue);
    onChange?.(nextValue);
  }

  const activeTab = tabs.find((tab) => tab.value === selectedValue);

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label="Content tabs"
        className="flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800"
      >
        {tabs.map((tab, index) => {
          const selected = tab.value === selectedValue;
          const tabId = `${generatedId}-tab-${index}`;

          return (
            <button
              key={tab.value}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${tabId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(tab.value)}
              className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition ${
                selected
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab && (
        <div
          id={`${generatedId}-tab-${tabs.findIndex((tab) => tab.value === selectedValue)}-panel`}
          role="tabpanel"
          tabIndex={0}
          className="pt-4 outline-none"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}