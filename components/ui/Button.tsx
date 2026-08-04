import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "gold" | "secondary" | "outline" | "ghost" | "destructive";
type ButtonSize = "sm" | "md" | "lg" | "xl";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", disabled, ...props }, ref) => {

    const base = "inline-flex items-center justify-center font-semibold rounded-[var(--radius-md)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-navy)] disabled:opacity-40 disabled:pointer-events-none active:scale-[0.97]";

    const variants: Record<ButtonVariant, string> = {
      primary:
        "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] shadow-[var(--shadow-glow-green)] hover:shadow-[0_0_40px_rgba(22,163,74,0.4)] focus-visible:ring-[var(--color-primary)]",
      gold:
        "bg-[var(--color-accent)] text-[var(--color-text-inverse)] font-bold hover:bg-[var(--color-accent-light)] shadow-[var(--shadow-glow-gold)] hover:shadow-[0_0_40px_rgba(245,158,11,0.35)] focus-visible:ring-[var(--color-accent)]",
      secondary:
        "bg-[var(--color-surface-2)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-[var(--color-surface-3)] hover:border-[var(--color-border-hover)] focus-visible:ring-[var(--color-primary)]",
      outline:
        "border border-[var(--color-border)] bg-transparent text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary-light)] hover:bg-[var(--color-primary-glow)] focus-visible:ring-[var(--color-primary)]",
      ghost:
        "bg-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text-primary)] focus-visible:ring-[var(--color-primary)]",
      destructive:
        "bg-[var(--color-error)] text-white hover:opacity-90 focus-visible:ring-[var(--color-error)]",
    };

    const sizes: Record<ButtonSize, string> = {
      sm: "h-8 px-3 text-xs gap-1.5",
      md: "h-10 px-4 text-sm gap-2",
      lg: "h-12 px-6 text-base gap-2",
      xl: "h-14 px-8 text-lg gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
export { Button };
