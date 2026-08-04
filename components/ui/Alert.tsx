"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

type AlertVariant = "info" | "success" | "warning" | "error";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const variantStyles: Record<AlertVariant, string> = {
  info: "bg-blue-50 border-[var(--color-info)] text-blue-900",
  success: "bg-green-50 border-[var(--color-success)] text-green-900",
  warning: "bg-amber-50 border-[var(--color-warning)] text-amber-900",
  error: "bg-red-50 border-[var(--color-error)] text-red-900",
};

const titleStyles: Record<AlertVariant, string> = {
  info: "text-blue-800",
  success: "text-green-800",
  warning: "text-amber-800",
  error: "text-red-800",
};

export function Alert({
  className,
  variant = "info",
  title,
  dismissible = false,
  onDismiss,
  children,
  ...props
}: AlertProps) {
  const [visible, setVisible] = React.useState(true);

  if (!visible) return null;

  const handleDismiss = () => {
    setVisible(false);
    onDismiss?.();
  };

  return (
    <div
      role="alert"
      className={cn(
        "relative flex gap-3 rounded-[var(--radius-md)] border-l-4 p-4",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      <div className="flex-1">
        {title && (
          <p className={cn("font-semibold text-sm mb-1", titleStyles[variant])}>
            {title}
          </p>
        )}
        <div className="text-sm leading-relaxed">{children}</div>
      </div>
      {dismissible && (
        <button
          onClick={handleDismiss}
          aria-label="Dismiss alert"
          className="shrink-0 opacity-60 hover:opacity-100 transition-opacity"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
