"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase-client";

interface Note {
  id: string;
  subject: string;
  title: string;
  drive_link: string;
  created_at: string;
}

const SUBJECTS = ["All", "Mathematics", "English", "General Science", "Islamiat", "Pakistan Studies", "Urdu", "IQ & Mental Ability", "General Knowledge", "Past Papers", "Other"];

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.from("notes").select("*").order("created_at", { ascending: false });
    setNotes((data as Note[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const filtered = filter === "All" ? notes : notes.filter((n) => n.subject === filter);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
          📚 Notes & Resources
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Study notes and booklets shared by ACMA.</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {SUBJECTS.map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filter === s ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-surface-3)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"}`}>
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-[var(--color-text-muted)] text-sm">Loading...</p>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)]">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-[var(--color-text-muted)] text-sm">No notes available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((n) => (
            <a key={n.id} href={n.drive_link} target="_blank" rel="noopener noreferrer"
              className="card-hover block bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-5 group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 flex items-center justify-center shrink-0 text-lg">
                  📄
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-semibold text-[var(--color-primary-light)] uppercase tracking-wider">{n.subject}</span>
                  <p className="font-semibold text-[var(--color-text-primary)] text-sm mt-1 group-hover:text-[var(--color-primary-light)] transition-colors">{n.title}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    {new Date(n.created_at).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
                <span className="text-[var(--color-primary-light)] text-xs font-semibold shrink-0 group-hover:underline">Open →</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
