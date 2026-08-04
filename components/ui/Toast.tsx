"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { X, CheckCircle, AlertTriangle, Info, XCircle } from "lucide-react";

type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastItem {
  id: string;
  message: string;
  variant?: ToastVariant;
  duration?: number;
}

interface ToastProps extends ToastItem {
  onRemove: (id: string) => void;
}

const variantConfig: Record<ToastVariant, { icon: React.ReactNode; classes: string }> = {
  success: { icon: <CheckCircle className="w-4 h-4" />, classes: "bg-green-50 border-[var(--color-success)] text-green-900" },
  error: { icon: <XCircle className="w-4 h-4" />, classes: "bg-red-50 border-[var(--color-error)] text-red-900" },
  warning: { icon: <AlertTriangle className="w-4 h-4" />, classes: "bg-amber-50 border-[var(--color-warning)] text-amber-900" },
  info: { icon: <Info className="w-4 h-4" />, classes: "bg-blue-50 border-[var(--color-info)] text-blue-900" },
};

function Toast({ id, message, variant = "info", duration = 4000, onRemove }: ToastProps) {
  React.useEffect(() => {
    const timer = setTimeout(() => onRemove(id), duration);
    return () => clearTimeout(timer);
  }, [id, duration, onRemove]);

  const config = variantConfig[variant];

  return (
    <div className={cn("flex items-start gap-3 px-4 py-3 rounded-[var(--radius-md)] border-l-4 shadow-[var(--shadow-md)] min-w-[280px] max-w-sm", config.classes)}>
      <span className="shrink-0 mt-0.5">{config.icon}</span>
      <p className="text-sm flex-1 leading-relaxed">{message}</p>
      <button onClick={() => onRemove(id)} aria-label="Dismiss" className="shrink-0 opacity-60 hover:opacity-100">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

// Context
interface ToastContextValue {
  addToast: (toast: Omit<ToastItem, "id">) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);

  const addToast = React.useCallback((toast: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...toast, id }]);
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <Toast key={t.id} {...t} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
