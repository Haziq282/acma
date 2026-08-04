"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export interface CheckboxProps {
  id?: string;
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
}

export function Checkbox({
  id,
  label,
  checked,
  defaultChecked,
  disabled = false,
  onChange,
  className,
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked ?? false);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;
  const inputId = id ?? `checkbox-${label?.toLowerCase().replace(/\s+/g, "-")}`;

  const handleChange = () => {
    if (disabled) return;
    const next = !isChecked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  };

  return (
    <label
      htmlFor={inputId}
      className={cn(
        "inline-flex items-center gap-2.5 cursor-pointer select-none",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <span
        role="checkbox"
        aria-checked={isChecked}
        aria-disabled={disabled}
        onClick={handleChange}
        className={cn(
          "w-5 h-5 rounded-[var(--radius-sm)] border-2 flex items-center justify-center shrink-0 transition-colors duration-[var(--transition-fast)]",
          isChecked
            ? "bg-[var(--color-primary)] border-[var(--color-primary)]"
            : "bg-[var(--color-surface)] border-[var(--color-border-dark)] hover:border-[var(--color-primary)]"
        )}
      >
        {isChecked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </span>
      <input
        id={inputId}
        type="checkbox"
        checked={isChecked}
        disabled={disabled}
        onChange={handleChange}
        className="sr-only"
      />
      {label && (
        <span className="text-sm text-[var(--color-text-primary)]">{label}</span>
      )}
    </label>
  );
}
