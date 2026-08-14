"use client";

import { useCallback, useEffect, useState } from "react";

interface EditableSummaryProps {
  initialValue: string;
  storageKey: string;
}

export default function EditableSummary({
  initialValue,
  storageKey,
}: EditableSummaryProps) {
  const [savedValue, setSavedValue] = useState(initialValue);
  const [value, setValue] = useState(initialValue);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored !== null) {
      setSavedValue(stored);
      setValue(stored);
    }
    setHydrated(true);
  }, [storageKey]);

  const isDirty = value !== savedValue;
  const differsFromOriginal = savedValue !== initialValue;

  const handleSave = useCallback(() => {
    if (value === savedValue) return;
    localStorage.setItem(storageKey, value);
    setSavedValue(value);
    setSaveStatus("saved");
    window.setTimeout(() => setSaveStatus("idle"), 2000);
  }, [savedValue, storageKey, value]);

  const handleResetToOriginal = () => {
    setValue(initialValue);
  };

  const handleRevert = () => {
    setValue(savedValue);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "s") {
        event.preventDefault();
        handleSave();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSave]);

  if (!hydrated) {
    return (
      <div className="rounded-[13px] border border-[rgba(59,59,141,0.15)] px-3 py-2.5">
        <p className="min-h-[120px] whitespace-pre-wrap text-[9px] leading-3 text-[#606069]">
          {initialValue}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={`rounded-[13px] border px-3 py-2.5 transition-colors ${
          isDirty
            ? "border-[#000045] bg-white"
            : "border-[rgba(59,59,141,0.15)] bg-white"
        }`}
      >
        <textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-label="ParaAI summary"
          className="min-h-[120px] w-full resize-y whitespace-pre-wrap bg-transparent text-[9px] leading-3 text-[#606069] outline-none"
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-[9px] text-[#606069]">
          {saveStatus === "saved"
            ? "Saved"
            : isDirty
              ? "Unsaved edits"
              : differsFromOriginal
                ? "Saved version"
                : "ParaAI original"}
        </span>
        <div className="flex items-center gap-2">
          {isDirty && (
            <>
              <button
                type="button"
                onClick={handleRevert}
                className="text-[9px] font-medium text-[#000045] underline"
              >
                Revert
              </button>
              <button
                type="button"
                onClick={handleResetToOriginal}
                className="text-[9px] font-medium text-[#000045] underline"
              >
                Reset to original
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-md border border-[rgba(59,59,141,0.15)] bg-[#000045] px-2.5 py-1 text-[9px] text-white"
              >
                Save
              </button>
            </>
          )}
          {!isDirty && differsFromOriginal && (
            <button
              type="button"
              onClick={handleResetToOriginal}
              className="text-[9px] font-medium text-[#000045] underline"
            >
              Reset to original
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
