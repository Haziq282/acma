import * as React from "react";
import { cn } from "@/lib/utils";

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showPercent?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "gold" | "success" | "error";
  className?: string;
}

const trackHeight = { sm: "h-1.5", md: "h-2.5", lg: "h-4" };

const fillColor = {
  primary: "bg-[var(--color-primary)]",
  gold: "bg-[var(--color-accent)]",
  success: "bg-[var(--color-success)]",
  error: "bg-[var(--color-error)]",
};

export function Progress({
  value,
  max = 100,
  label,
  showPercent = false,
  size = "md",
  variant = "primary",
  className,
}: ProgressProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("w-full", className)}>
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-sm text-[var(--color-text-secondary)]">{label}</span>}
          {showPercent && <span className="text-xs font-medium text-[var(--color-text-muted)]">{Math.round(percent)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={cn("w-full rounded-[var(--radius-full)] bg-[var(--color-surface-3)] overflow-hidden", trackHeight[size])}
      >
        <div
          className={cn("h-full rounded-[var(--radius-full)] transition-all duration-500 ease-out", fillColor[variant])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
