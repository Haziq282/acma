import { Brain, BarChart2, BookOpen, Clock, ShieldCheck, Trophy } from "lucide-react";

const features = [
  { icon: Brain, title: "AI-Powered Practice", description: "Questions adapt to your level in real time. The more you practice, the smarter it gets about your weak spots.", color: "text-[var(--color-primary-light)]", bg: "bg-[var(--color-primary)]/10 border-[var(--color-primary)]/20" },
  { icon: BarChart2, title: "Deep Analytics", description: "Track progress by subject, topic, and time. Know exactly what to revise and when.", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { icon: BookOpen, title: "Full Syllabus", description: "MDCAT, CSS, ISSB, Cadet College — every subject, every topic, fully covered.", color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
  { icon: Clock, title: "Timed Mock Exams", description: "Real exam conditions with instant AI-powered feedback on every answer.", color: "text-[var(--color-accent)]", bg: "bg-[var(--color-accent)]/10 border-[var(--color-accent)]/20" },
  { icon: ShieldCheck, title: "Verified Questions", description: "50,000+ questions reviewed by educators and built from past paper analysis.", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { icon: Trophy, title: "Leaderboards", description: "Compete with peers across Pakistan, set weekly targets, stay motivated.", color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20" },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-[var(--color-surface)]">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] text-xs font-semibold uppercase tracking-widest mb-4">
            Why ACMA
          </div>
          <h2 className="text-4xl font-bold text-[var(--color-text-primary)] mb-4" style={{ fontFamily: "var(--font-jakarta)" }}>
            Everything you need to succeed
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            Built for serious students who want results — not just content.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="card-hover group rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-6 shadow-[var(--shadow-card)]">
              <div className={`w-11 h-11 rounded-[var(--radius-md)] border flex items-center justify-center mb-5 ${f.bg}`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>
                {f.title}
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
