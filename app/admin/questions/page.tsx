"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase-client";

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
  created_at: string;
}

const SUBJECTS = ["Mathematics", "English", "General Science", "Islamiat", "Pakistan Studies", "Urdu", "IQ & Mental Ability", "General Knowledge"];

export default function AdminQuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [subject, setSubject] = useState("Mathematics");
  const [questionText, setQuestionText] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [explanation, setExplanation] = useState("");
  const [filterSubject, setFilterSubject] = useState("All");

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.from("questions").select("*").order("created_at", { ascending: false });
    setQuestions((data as Question[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchQuestions(); }, [fetchQuestions]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    await supabase.from("questions").insert([{
      subject, topic: "", question_text: questionText,
      option_a: optionA, option_b: optionB, option_c: optionC, option_d: optionD,
      correct_answer: "A", explanation,
    }]);
    setQuestionText(""); setOptionA(""); setOptionB(""); setOptionC(""); setOptionD(""); setExplanation("");
    await fetchQuestions();
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    await supabase.from("questions").delete().eq("id", id);
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const filtered = filterSubject === "All" ? questions : questions.filter((q) => q.subject === filterSubject);

  const fieldClass = "w-full bg-[#0d1117] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#f0a500]/50 focus:ring-1 focus:ring-[#f0a500]/30 transition-colors";

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-1 tracking-tight">MANAGE MCQS</h1>
      <p className="text-white/50 mb-8 text-sm">{questions.length} questions in the bank</p>

      {/* Add form */}
      <div className="bg-[#161b22] rounded-2xl border border-white/10 p-6 mb-8">
        <h2 className="text-lg font-bold text-white mb-5">Add New MCQ</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2">Subject</label>
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className={fieldClass}>
              {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2">Question Text</label>
            <textarea value={questionText} onChange={(e) => setQuestionText(e.target.value)} required rows={3}
              placeholder="Write the question here..."
              className={`${fieldClass} resize-none`} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-green-400 uppercase tracking-widest block mb-2">Option A (Correct)</label>
              <input value={optionA} onChange={(e) => setOptionA(e.target.value)} required placeholder="" className={`${fieldClass} border-green-500/30 focus:border-green-500/50`} />
            </div>
            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2">Option B</label>
              <input value={optionB} onChange={(e) => setOptionB(e.target.value)} required placeholder="" className={fieldClass} />
            </div>
            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2">Option C</label>
              <input value={optionC} onChange={(e) => setOptionC(e.target.value)} required placeholder="" className={fieldClass} />
            </div>
            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2">Option D</label>
              <input value={optionD} onChange={(e) => setOptionD(e.target.value)} required placeholder="" className={fieldClass} />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2">Explanation (Optional)</label>
            <input value={explanation} onChange={(e) => setExplanation(e.target.value)}
              placeholder="Explain why A is correct..."
              className={fieldClass} />
          </div>

          <button type="submit" disabled={saving}
            className="w-fit px-6 py-3 rounded-xl font-bold text-sm bg-[#f0a500] text-black hover:bg-[#f0b830] transition-colors disabled:opacity-50">
            {saving ? "Adding..." : "Add Question"}
          </button>
        </form>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap mb-5">
        {["All", ...SUBJECTS].map((s) => (
          <button key={s} onClick={() => setFilterSubject(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${filterSubject === s ? "bg-[#f0a500] text-black" : "bg-white/5 text-white/50 hover:text-white"}`}>
            {s}
          </button>
        ))}
      </div>

      {/* Questions list */}
      {loading ? <p className="text-white/40 text-sm">Loading...</p> : filtered.length === 0 ? (
        <p className="text-white/40 text-sm">No questions yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((q) => (
            <div key={q.id} className="bg-[#161b22] rounded-2xl border border-white/10 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-semibold text-[#f0a500] uppercase tracking-wider">{q.subject}</span>
                  <p className="text-white text-sm mt-1 leading-relaxed">{q.question_text}</p>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    {[["A", q.option_a], ["B", q.option_b], ["C", q.option_c], ["D", q.option_d]].map(([opt, val]) => (
                      <p key={opt} className={`text-xs px-3 py-1.5 rounded-lg ${opt === "A" ? "bg-green-500/10 text-green-400" : "bg-white/5 text-white/50"}`}>
                        <span className="font-bold">{opt}.</span> {val}
                      </p>
                    ))}
                  </div>
                  {q.explanation && <p className="text-xs text-white/40 mt-2 italic">{q.explanation}</p>}
                </div>
                <button onClick={() => handleDelete(q.id)}
                  className="text-red-400 hover:text-red-300 text-xs font-semibold shrink-0 px-3 py-1.5 rounded-lg hover:bg-red-500/10 transition-colors">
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
