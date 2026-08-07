"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/admin", icon: "🏠", label: "Overview", exact: true },
  { href: "/admin/users", icon: "✅", label: "Approvals" },
  { href: "/admin/questions", icon: "📝", label: "Questions" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-[var(--color-surface-2)]">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 shrink-0 bg-[var(--color-navy)] min-h-screen">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 px-5 py-5 border-b border-white/10">
          <span className="flex items-center justify-center w-8 h-8 rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-text-inverse)] font-bold text-sm">A</span>
          <div>
            <span className="font-bold text-white text-lg tracking-tight">ACMA</span>
            <p className="text-xs text-white/40 leading-none">Admin Panel</p>
          </div>
        </Link>

        {/* Nav */}
        <nav className="flex-1 py-4">
          <ul className="flex flex-col gap-1 px-3">
            {NAV_ITEMS.map(({ href, icon, label, exact }) => {
              const isActive = exact ? pathname === href : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-colors ${
                      isActive ? "bg-white/15 text-white" : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span className="text-base w-5 text-center">{icon}</span>
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Back to site */}
        <div className="px-4 py-4 border-t border-white/10">
          <Link href="/dashboard" className="flex items-center gap-2 text-xs text-white/50 hover:text-white transition-colors">
            <span>←</span> Back to Student View
          </Link>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed inset-x-0 top-0 z-40 bg-[var(--color-navy)] border-b border-white/10 flex items-center justify-between px-4 h-14">
        <Link href="/" className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-[var(--radius-sm)] bg-[var(--color-accent)] flex items-center justify-center text-white font-bold text-sm">A</span>
          <span className="font-bold text-white">Admin</span>
        </Link>
      </div>

      {/* Main */}
      <main className="flex-1 min-w-0 pt-14 md:pt-0">
        <div className="p-6 md:p-8 max-w-5xl">
          {children}
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-[var(--color-navy)] border-t border-white/10">
        <ul className="flex items-center justify-around px-2 py-2">
          {NAV_ITEMS.map(({ href, icon, label }) => (
            <li key={href}>
              <Link href={href} className="flex flex-col items-center gap-0.5 px-3 py-1 text-white/60 hover:text-white transition-colors">
                <span className="text-lg">{icon}</span>
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
