"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase-client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";

interface Question {
  id: string;
  subject: string;
  topic: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  explanation: string;
  difficulty: string;
  college: string;
  created_at: string;
}

const SUBJECTS = ["Mathematics", "English", "General Science", "Islamiat", "Pakistan Studies", "Urdu", "IQ & Mental Ability", "General Knowledge"];
const COLLEGES = ["CCH", "CCP", "CCR", "CCL", "PMA", "General"];
const DIFFICULTIES = ["easy", "medium", "hard"];

const emptyForm = {
  subject: "",
  topic: "",
  question_text: "",
  option_a: "",
  option_b: "",
  option_c: "",
  option_d: "",
  correct_answer: "A",
  explanation: "",
  difficulty: "medium",
  college: "General",
};

export default function AdminQuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [filterSubject, setFilterSubject] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("questions")
      .select("*")
      .order("created_at", { ascending: false });
    setQuestions((data as Question[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchQuestions(); }, [fetchQuestions]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    await supabase.from("questions").insert([form]);
    setForm(emptyForm);
    setShowForm(false);
    await fetchQuestions();
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    await supabase.from("questions").delete().eq("id", id);
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const filtered = filterSubject === "all" ? questions : questions.filter((q) => q.subject === filterSubject);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
            Question Bank
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">{questions.length} questions total</p>
        </div>
        <Button variant="primary" size="md" onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Question
        </Button>
      </div>

      {/* Add Question Form */}
      {showForm && (
        <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-primary)]/30 p-6">
          <h2 className="font-bold text-[var(--color-text-primary)] mb-5" style={{ fontFamily: "var(--font-jakarta)" }}>
            New Question
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[var(--color-text-secondary)]">Subject</label>
                <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required
                  className="w-full px-3 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-3)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                  <option value="">Select subject</option>
                  {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              {/* College */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[var(--color-text-secondary)]">College</label>
                <select value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-3)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                  {COLLEGES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              {/* Difficulty */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[var(--color-text-secondary)]">Difficulty</label>
                <select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-3)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                  {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            <Input label="Topic" placeholder="e.g. Algebra, Grammar, Photosynthesis" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} required />
            <Textarea label="Question Text" placeholder="Write the full question here..." value={form.question_text} onChange={(e) => setForm({ ...form, question_text: e.target.value })} required />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Option A" placeholder="Option A" value={form.option_a} onChange={(e) => setForm({ ...form, option_a: e.target.value })} required />
              <Input label="Option B" placeholder="Option B" value={form.option_b} onChange={(e) => setForm({ ...form, option_b: e.target.value })} required />
              <Input label="Option C" placeholder="Option C" value={form.option_c} onChange={(e) => setForm({ ...form, option_c: e.target.value })} required />
              <Input label="Option D" placeholder="Option D" value={form.option_d} onChange={(e) => setForm({ ...form, option_d: e.target.value })} required />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-[var(--color-text-secondary)]">Correct Answer</label>
              <select value={form.correct_answer} onChange={(e) => setForm({ ...form, correct_answer: e.target.value })}
                className="w-full px-3 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-3)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                {["A", "B", "C", "D"].map((o) => <option key={o} value={o}>Option {o}</option>)}
              </select>
            </div>

            <Textarea label="Explanation (optional)" placeholder="Explain why this is the correct answer..." value={form.explanation} onChange={(e) => setForm({ ...form, explanation: e.target.value })} />

            <div className="flex gap-3">
              <Button type="submit" variant="primary" size="md" disabled={saving}>{saving ? "Saving…" : "Save Question"}</Button>
              <Button type="button" variant="ghost" size="md" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </form>
        </div>
      )}

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setFilterSubject("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filterSubject === "all" ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-surface-3)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"}`}>
          All
        </button>
        {SUBJECTS.map((s) => (
          <button key={s} onClick={() => setFilterSubject(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filterSubject === s ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-surface-3)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"}`}>
            {s}
          </button>
        ))}
      </div>

      {/* Questions List */}
      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} variant="rect" height="70px" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)]">
          <p className="text-4xl mb-3">📝</p>
          <p className="text-[var(--color-text-muted)] text-sm">No questions yet. Add your first one above.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((q) => (
            <div key={q.id} className="bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden">
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <button onClick={() => setExpandedId(expandedId === q.id ? null : q.id)} className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]">
                    {expandedId === q.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  <p className="text-sm text-[var(--color-text-primary)] truncate">{q.question_text}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="neutral" size="sm">{q.subject}</Badge>
                  <Badge variant={q.difficulty === "easy" ? "success" : q.difficulty === "hard" ? "error" : "gold"} size="sm">{q.difficulty}</Badge>
                  <button onClick={() => handleDelete(q.id)} className="text-[var(--color-error)] hover:opacity-80 transition-opacity p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {expandedId === q.id && (
                <div className="px-5 pb-5 border-t border-[var(--color-border)] pt-4">
                  <p className="text-sm text-[var(--color-text-primary)] mb-4 leading-relaxed">{q.question_text}</p>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {["A", "B", "C", "D"].map((opt) => {
                      const key = `option_${opt.toLowerCase()}` as keyof Question;
                      const isCorrect = q.correct_answer === opt;
                      return (
                        <div key={opt} className={`px-3 py-2 rounded-[var(--radius-md)] text-sm border ${isCorrect ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]" : "border-[var(--color-border)] text-[var(--color-text-secondary)]"}`}>
                          <span className="font-bold mr-2">{opt}.</span>{q[key]}
                        </div>
                      );
                    })}
                  </div>
                  {q.explanation && (
                    <p className="text-xs text-[var(--color-text-muted)] bg-[var(--color-surface-3)] rounded-[var(--radius-md)] px-3 py-2">
                      <span className="font-semibold text-[var(--color-text-secondary)]">Explanation: </span>{q.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
