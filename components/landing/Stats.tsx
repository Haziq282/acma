const stats = [
  { value: "5,000+", label: "Active Students" },
  { value: "20,000+", label: "Practice MCQs" },
  { value: "92%", label: "Admission Rate" },
  { value: "10+", label: "Cadet Colleges Covered" },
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
