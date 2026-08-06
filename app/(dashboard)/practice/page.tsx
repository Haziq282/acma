import { BookOpen, Clock, Zap } from "lucide-react";

const subjects = [
  { name: "Biology", topics: 24, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { name: "Chemistry", topics: 18, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { name: "Physics", topics: 20, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
  { name: "Mathematics", topics: 22, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  { name: "English", topics: 12, color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20" },
  { name: "Islamiat", topics: 10, color: "text-teal-400", bg: "bg-teal-500/10 border-teal-500/20" },
];

const modes = [
  { icon: Zap, title: "Quick Practice", desc: "10 questions, untimed", badge: "Beginner friendly" },
  { icon: Clock, title: "Timed Mock Test", desc: "40 questions, exam conditions", badge: "Most popular" },
  { icon: BookOpen, title: "Topic Review", desc: "Focus on one topic at a time", badge: "Targeted prep" },
];

export default function PracticePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
          Practice
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Choose a subject and mode to start practicing.</p>
      </div>

      {/* Modes */}
      <div>
        <h2 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-widest mb-4">Practice Mode</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {modes.map((m) => (
            <div key={m.title} className="card-hover bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-5 cursor-pointer">
              <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 flex items-center justify-center mb-4">
                <m.icon className="w-5 h-5 text-[var(--color-primary-light)]" />
              </div>
              <p className="font-semibold text-[var(--color-text-primary)] mb-1">{m.title}</p>
              <p className="text-xs text-[var(--color-text-muted)] mb-3">{m.desc}</p>
              <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20">
                {m.badge}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subjects */}
      <div>
        <h2 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-widest mb-4">Select Subject</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {subjects.map((s) => (
            <div key={s.name} className="card-hover bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-5 cursor-pointer flex items-center gap-4">
              <div className={`w-10 h-10 rounded-[var(--radius-md)] border flex items-center justify-center shrink-0 ${s.bg}`}>
                <BookOpen className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <p className="font-semibold text-[var(--color-text-primary)] text-sm">{s.name}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{s.topics} topics</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coming soon banner */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 p-5 text-center">
        <p className="text-sm text-[var(--color-primary-light)] font-medium">AI-powered adaptive testing coming soon</p>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">Questions will adapt to your level in real time.</p>
      </div>
    </div>
  );
}
