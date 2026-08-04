"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  label?: string;
  helperText?: string;
  errorText?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
  className?: string;
  id?: string;
}

export function Select({
  options,
  value,
  defaultValue,
  placeholder = "Select an option",
  label,
  helperText,
  errorText,
  disabled = false,
  onChange,
  className,
  id,
}: SelectProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? "");
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  const hasError = !!errorText;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (!isControlled) setInternal(e.target.value);
    onChange?.(e.target.value);
  };

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[var(--color-text-primary)]">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={inputId}
          value={current}
          onChange={handleChange}
          disabled={disabled}
          aria-invalid={hasError}
          className={cn(
            "w-full appearance-none px-4 py-2.5 pr-10 rounded-[var(--radius-md)] border text-sm",
            "bg-[var(--color-surface)] text-[var(--color-text-primary)]",
            "transition-colors duration-[var(--transition-fast)]",
            "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            !current && "text-[var(--color-text-muted)]",
            hasError
              ? "border-[var(--color-error)]"
              : "border-[var(--color-border)] hover:border-[var(--color-border-dark)]"
          )}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
      </div>
      {helperText && !hasError && (
        <p className="text-xs text-[var(--color-text-muted)]">{helperText}</p>
      )}
      {hasError && (
        <p role="alert" className="text-xs text-[var(--color-error)]">{errorText}</p>
      )}
    </div>
  );
}
