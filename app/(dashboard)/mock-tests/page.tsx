import { Clock, FileText, Trophy } from "lucide-react";

const tests = [
  { title: "CCH Full Mock Test 2023", subject: "All Subjects", questions: 100, duration: "2 hours", difficulty: "Hard" },
  { title: "Mathematics Quick Test", subject: "Mathematics", questions: 30, duration: "45 mins", difficulty: "Medium" },
  { title: "English Grammar Test", subject: "English", questions: 25, duration: "30 mins", difficulty: "Easy" },
  { title: "General Science Test", subject: "General Science", questions: 40, duration: "1 hour", difficulty: "Medium" },
];

export default function MockTestsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
          🎯 Mock Tests
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Full-length timed tests simulating real cadet college exams.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tests.map((t) => (
          <div key={t.title} className="card-hover bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 flex items-center justify-center">
                <FileText className="w-5 h-5 text-[var(--color-primary-light)]" />
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                t.difficulty === "Hard" ? "bg-red-500/10 text-red-400" :
                t.difficulty === "Medium" ? "bg-amber-500/10 text-amber-400" :
                "bg-green-500/10 text-green-400"
              }`}>{t.difficulty}</span>
            </div>
            <h3 className="font-bold text-[var(--color-text-primary)] mb-1">{t.title}</h3>
            <p className="text-xs text-[var(--color-text-muted)] mb-4">{t.subject}</p>
            <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)]">
              <span className="flex items-center gap-1"><Trophy className="w-3.5 h-3.5" />{t.questions} questions</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{t.duration}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 p-5 text-center">
        <p className="text-sm text-[var(--color-primary-light)] font-medium">Interactive timed tests coming soon</p>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">Full exam simulation with timer, auto-submit, and instant results.</p>
      </div>
    </div>
  );
}
