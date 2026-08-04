import { Avatar } from "@/components/ui/Avatar";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Ahmed Raza", role: "Cadet College Admission 2025", body: "ACMA's mock tests were almost identical to the actual exam. I scored 94% and got my first choice college.", initials: "AR", stars: 5 },
  { name: "Fatima Khan", role: "MDCAT Qualifier 2024", body: "The AI explanations for wrong answers saved me. I went from 65% to 89% in just 6 weeks of consistent practice.", initials: "FK", stars: 5 },
  { name: "Usman Tariq", role: "CSS Aspirant, Islamabad", body: "Best platform for CSS current affairs and essay prep. The analytics showed exactly where I was losing marks.", initials: "UT", stars: 5 },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[var(--color-surface-2)]">
      <div className="container-page">
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-xs font-semibold uppercase tracking-widest mb-4">
            Student Stories
          </div>
          <h2 className="text-4xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
            Real results from real students
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="card-hover rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] flex flex-col">
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[var(--color-accent)] text-[var(--color-accent)]" />
                ))}
              </div>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.body}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-border)]">
                <Avatar fallback={t.initials} size="md" />
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text-primary)]">{t.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
