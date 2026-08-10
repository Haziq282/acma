import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, errorText, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    const hasError = typeof errorText === "string" && errorText.length > 0;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-[var(--color-text-secondary)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          className={cn(
            "w-full px-4 py-3 rounded-[var(--radius-md)] border text-sm",
            "bg-[var(--color-surface-3)] text-[var(--color-text-primary)]",
            "placeholder:text-[var(--color-text-muted)]",
            "transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent",
            "disabled:opacity-40 disabled:cursor-not-allowed",
            hasError
              ? "border-[var(--color-error)] focus:ring-[var(--color-error)]"
              : "border-[var(--color-border)] hover:border-[var(--color-border-hover)]",
            className
          )}
          {...props}
        />
        {helperText && !hasError && (
          <p id={`${inputId}-helper`} className="text-xs text-[var(--color-text-muted)]">{helperText}</p>
        )}
        {hasError && (
          <p id={`${inputId}-error`} role="alert" className="text-xs text-[var(--color-error)]">{errorText}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
export { Input };
