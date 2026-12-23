"use client";

import type { ClipboardEvent, KeyboardEvent } from "react";
import { isBlockedKey } from "@/lib/validation";

type NumberFieldProps = {
  id: string;
  label: string;
  hint?: string;
  explain?: string;
  value: string;
  error?: string;
  allowNegative?: boolean;
  onChange: (value: string) => void;
};

export function NumberField({
  id,
  label,
  hint,
  explain,
  value,
  error,
  allowNegative = false,
  onChange,
}: NumberFieldProps) {
  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const control = ["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight", "Home", "End"];
    if (event.ctrlKey || event.metaKey || control.includes(event.key)) return;
    if (isBlockedKey(event.key, allowNegative && !value.includes("-"))) {
      event.preventDefault();
    }
    if (event.key === "-" && value.length > 0) {
      event.preventDefault();
    }
    if (event.key === "." && value.includes(".")) {
      event.preventDefault();
    }
  }

  function onPaste(event: ClipboardEvent<HTMLInputElement>) {
    const text = event.clipboardData.getData("text");
    const allowed = allowNegative ? /^-?\d*\.?\d*$/ : /^\d*\.?\d*$/;
    if (!allowed.test(text)) {
      event.preventDefault();
    }
  }

  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <input
        id={id}
        name={id}
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
        className={`w-full rounded-xl border bg-paper px-3.5 py-2.5 text-[15px] text-ink outline-none transition ${
          error
            ? "border-rose-400 ring-2 ring-rose-100"
            : "border-line focus:border-primary focus:ring-2 focus:ring-primary/15"
        }`}
      />
      {error ? (
        <span className="mt-1 block text-xs text-rose-700">{error}</span>
      ) : (
        <>
          {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
          {explain ? <span className="mt-1 block text-xs leading-5 text-ink/70">{explain}</span> : null}
        </>
      )}
    </label>
  );
}
