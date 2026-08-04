"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function FeedbackForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (rating === 0) {
      setError("Please select a star rating.");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message, rating }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Something went wrong.");
      return;
    }

    setSuccess(true);
    setName("");
    setMessage("");
    setRating(0);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="bg-[var(--color-surface)] rounded-[var(--radius-xl)] border border-[var(--color-border)] shadow-[var(--shadow-md)] p-8">
        <h2
          className="text-2xl font-bold text-[var(--color-text-primary)] mb-1"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          Share your feedback
        </h2>
        <p className="text-sm text-[var(--color-text-muted)] mb-6">
          Help us improve ACMA for every student.
        </p>

        {success ? (
          <Alert variant="success" title="Thank you!">
            Your feedback has been submitted. We appreciate it.
          </Alert>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Input
              label="Your Name"
              placeholder="Ahmed Raza"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            {/* Star Rating */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-[var(--color-text-primary)]">
                Rating
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHovered(star)}
                    onMouseLeave={() => setHovered(0)}
                    aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={cn(
                        "w-7 h-7 transition-colors",
                        star <= (hovered || rating)
                          ? "fill-[var(--color-accent)] text-[var(--color-accent)]"
                          : "text-[var(--color-border-dark)]"
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>

            <Textarea
              label="Your Message"
              placeholder="Tell us about your experience with ACMA…"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              errorText={error || undefined}
            />

            <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-full">
              {loading ? "Submitting…" : "Submit Feedback"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
