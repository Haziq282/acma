"use client";

import { useState, useEffect, useCallback } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { Star, Eye, EyeOff } from "lucide-react";
import type { Feedback } from "@/types/feedback";

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-4 h-4 ${
            s <= rating
              ? "fill-[var(--color-accent)] text-[var(--color-accent)]"
              : "text-[var(--color-border-dark)]"
          }`}
        />
      ))}
    </div>
  );
}

export default function AdminFeedbackPage() {
  const [items, setItems] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/feedback/all");
    if (res.ok) {
      const data = await res.json();
      setItems(data);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const toggle = async (id: string, currentlyVisible: boolean) => {
    setUpdating(id);
    await fetch("/api/feedback", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action: currentlyVisible ? "hide" : "restore" }),
    });
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, is_visible: !currentlyVisible } : item
      )
    );
    setUpdating(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1
          className="text-2xl font-bold text-[var(--color-text-primary)]"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          Feedback Management
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          {items.length} total submissions · {items.filter((i) => i.is_visible).length} visible
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} variant="rect" height="100px" className="w-full" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="text-[var(--color-text-muted)] text-sm">No feedback submitted yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className={`bg-[var(--color-surface)] rounded-[var(--radius-lg)] border p-5 shadow-[var(--shadow-sm)] transition-opacity ${
                item.is_visible ? "border-[var(--color-border)]" : "border-[var(--color-border)] opacity-60"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="font-semibold text-[var(--color-text-primary)]">{item.name}</span>
                    <StarDisplay rating={item.rating} />
                    <Badge variant={item.is_visible ? "success" : "neutral"} size="sm" dot>
                      {item.is_visible ? "Visible" : "Hidden"}
                    </Badge>
                  </div>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item.message}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-2">
                    {new Date(item.created_at).toLocaleDateString("en-PK", {
                      year: "numeric", month: "short", day: "numeric",
                    })}
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={updating === item.id}
                  onClick={() => toggle(item.id, item.is_visible)}
                  className="shrink-0 gap-1.5"
                >
                  {item.is_visible ? (
                    <><EyeOff className="w-3.5 h-3.5" /> Hide</>
                  ) : (
                    <><Eye className="w-3.5 h-3.5" /> Show</>
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
