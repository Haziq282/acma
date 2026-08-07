import Link from "next/link";

const cards = [
  {
    href: "/admin/users",
    icon: "✅",
    title: "Student Approvals",
    desc: "Review pending signups and approve or reject students.",
    color: "border-amber-500/30 bg-amber-500/5",
  },
  {
    href: "/admin/questions",
    icon: "📝",
    title: "Question Bank",
    desc: "Add, edit, and manage MCQs for cadet college prep.",
    color: "border-[var(--color-primary)]/30 bg-[var(--color-primary)]/5",
  },
];

export default function AdminPage() {
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>
        Admin Overview
      </h1>
      <p className="text-[var(--color-text-secondary)] mb-8 text-sm">
        Manage student approvals and question bank from here.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {cards.map((c) => (
          <Link key={c.href} href={c.href}>
            <div className={`card-hover rounded-[var(--radius-lg)] border p-6 ${c.color}`}>
              <span className="text-4xl mb-4 block">{c.icon}</span>
              <h2 className="font-bold text-[var(--color-text-primary)] text-lg mb-1" style={{ fontFamily: "var(--font-jakarta)" }}>
                {c.title}
              </h2>
              <p className="text-sm text-[var(--color-text-muted)]">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
