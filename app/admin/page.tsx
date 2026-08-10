import Link from "next/link";

export default function AdminPage() {
  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-2 tracking-tight">ADMIN PANEL</h1>
      <p className="text-white/50 mb-10 text-sm">Manage your ACMA platform from here.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { href: "/admin/users", icon: "👥", title: "Manage Students", desc: "Approve or reject student access", color: "border-amber-500/30 hover:border-amber-500/60" },
          { href: "/admin/questions", icon: "📝", title: "Manage MCQs", desc: "Add and remove practice questions", color: "border-blue-500/30 hover:border-blue-500/60" },
          { href: "/admin/notes", icon: "📚", title: "Manage Notes", desc: "Add notes and booklets via Google Drive", color: "border-green-500/30 hover:border-green-500/60" },
        ].map((c) => (
          <Link key={c.href} href={c.href}>
            <div className={`bg-[#161b22] rounded-2xl border p-6 transition-all cursor-pointer ${c.color}`}>
              <span className="text-4xl block mb-4">{c.icon}</span>
              <p className="font-bold text-white text-lg mb-1">{c.title}</p>
              <p className="text-sm text-white/50">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
