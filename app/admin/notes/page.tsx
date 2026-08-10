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

const SUBJECTS = ["Mathematics", "English", "General Science", "Islamiat", "Pakistan Studies", "Urdu", "IQ & Mental Ability", "General Knowledge", "Past Papers", "Other"];

export default function AdminNotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [subject, setSubject] = useState("Mathematics");
  const [title, setTitle] = useState("");
  const [driveLink, setDriveLink] = useState("");

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.from("notes").select("*").order("created_at", { ascending: false });
    setNotes((data as Note[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    await supabase.from("notes").insert([{ subject, title, drive_link: driveLink }]);
    setTitle(""); setDriveLink("");
    await fetchNotes();
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    await supabase.from("notes").delete().eq("id", id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const fieldClass = "w-full bg-[#0d1117] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#f0a500]/50 focus:ring-1 focus:ring-[#f0a500]/30 transition-colors";

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-1 tracking-tight">MANAGE NOTES</h1>
      <p className="text-white/50 mb-8 text-sm">{notes.length} resources available to students</p>

      {/* Add form */}
      <div className="bg-[#161b22] rounded-2xl border border-white/10 p-6 mb-8">
        <h2 className="text-lg font-bold text-white mb-5">Add New Note / Booklet</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2">Subject Category</label>
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className={fieldClass}>
              {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2">Title of Document</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} required
              placeholder="e.g. Battle of Badar Notes"
              className={fieldClass} />
          </div>

          <div>
            <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2">Google Drive / PDF Link</label>
            <input value={driveLink} onChange={(e) => setDriveLink(e.target.value)} required
              placeholder="https://drive.google.com/..."
              type="url"
              className={fieldClass} />
          </div>

          <button type="submit" disabled={saving}
            className="w-fit px-6 py-3 rounded-xl font-bold text-sm bg-[#f0a500] text-black hover:bg-[#f0b830] transition-colors disabled:opacity-50">
            {saving ? "Adding..." : "Add Resource"}
          </button>
        </form>
      </div>

      {/* Notes list */}
      {loading ? <p className="text-white/40 text-sm">Loading...</p> : notes.length === 0 ? (
        <p className="text-white/40 text-sm">No notes added yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {notes.map((n) => (
            <div key={n.id} className="bg-[#161b22] rounded-2xl border border-white/10 p-5 flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-[#f0a500] uppercase tracking-wider">{n.subject}</span>
                <p className="text-white text-sm font-semibold mt-1">{n.title}</p>
                <a href={n.drive_link} target="_blank" rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 truncate block mt-1 max-w-sm">
                  {n.drive_link}
                </a>
              </div>
              <div className="flex gap-2 shrink-0">
                <a href={n.drive_link} target="_blank" rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#f0a500]/10 text-[#f0a500] hover:bg-[#f0a500]/20 transition-colors">
                  Open
                </a>
                <button onClick={() => handleDelete(n.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
