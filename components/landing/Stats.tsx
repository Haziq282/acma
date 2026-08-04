const stats = [
  { value: "5,000+", label: "Active Students", suffix: "" },
  { value: "50,000+", label: "Practice Questions", suffix: "" },
  { value: "92%", label: "Pass Rate", suffix: "" },
  { value: "15+", label: "Exam Categories", suffix: "" },
];

export function Stats() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-surface-2)]">
      <div className="container-page py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold text-gradient-green mb-1" style={{ fontFamily: "var(--font-jakarta)" }}>
                {s.value}
              </p>
              <p className="text-sm text-[var(--color-text-muted)]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
