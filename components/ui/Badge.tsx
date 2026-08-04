import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "primary" | "gold" | "success" | "warning" | "error" | "neutral";
type BadgeSize = "sm" | "md" | "lg";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  icon?: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: "bg-green-100 text-[var(--color-primary)] border border-green-200",
  gold: "bg-amber-100 text-[var(--color-accent)] border border-amber-200",
  success: "bg-green-100 text-green-800 border border-green-200",
  warning: "bg-amber-100 text-amber-800 border border-amber-200",
  error: "bg-red-100 text-red-800 border border-red-200",
  neutral: "bg-[var(--color-surface-3)] text-[var(--color-text-secondary)] border border-[var(--color-border)]",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-xs",
  lg: "px-3 py-1 text-sm",
};

const dotStyles: Record<BadgeVariant, string> = {
  primary: "bg-[var(--color-primary)]",
  gold: "bg-[var(--color-accent)]",
  success: "bg-[var(--color-success)]",
  warning: "bg-[var(--color-warning)]",
  error: "bg-[var(--color-error)]",
  neutral: "bg-[var(--color-text-muted)]",
};

export function Badge({
  className,
  variant = "primary",
  size = "md",
  dot = false,
  icon,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-full)] font-medium tracking-wide",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", dotStyles[variant])} />
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
}
