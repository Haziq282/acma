import * as React from "react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => React.ReactNode;
  className?: string;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  emptyMessage?: string;
  className?: string;
}

export function Table<T>({ columns, data, keyExtractor, emptyMessage = "No data available.", className }: TableProps<T>) {
  return (
    <div className={cn("w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)]", className)}>
      <table className="w-full text-sm">
        <thead className="bg-[var(--color-surface-2)] border-b border-[var(--color-border)]">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={cn("px-4 py-3 text-left font-semibold text-[var(--color-text-secondary)] whitespace-nowrap", col.className)}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-[var(--color-text-muted)]">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={keyExtractor(row)} className="bg-[var(--color-surface)] hover:bg-[var(--color-surface-2)] transition-colors">
                {columns.map((col) => (
                  <td key={String(col.key)} className={cn("px-4 py-3 text-[var(--color-text-primary)]", col.className)}>
                    {col.render ? col.render(row) : String((row as Record<string, unknown>)[String(col.key)] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
