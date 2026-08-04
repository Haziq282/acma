import * as React from "react";
import { cn } from "@/lib/utils";

type SkeletonProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: "line" | "circle" | "rect";
  width?: string;
  height?: string;
};

export function Skeleton({ className, variant = "rect", width, height, style, ...props }: SkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading..."
      className={cn(
        "animate-pulse bg-[var(--color-surface-3)]",
        variant === "circle" && "rounded-full",
        variant === "line" && "rounded-[var(--radius-full)] h-4",
        variant === "rect" && "rounded-[var(--radius-md)]",
        className
      )}
      style={{ width, height, ...style }}
      {...props}
    />
  );
}
