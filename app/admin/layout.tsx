export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-surface-2)]">
      <header className="bg-[var(--color-navy-deep)] text-white px-6 py-4 flex items-center gap-3">
        <span
          className="text-lg font-bold"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          ACMA Admin
        </span>
        <span className="text-white/40 text-sm">— Admin Panel</span>
      </header>
      <main className="container-page py-8 max-w-5xl">{children}</main>
    </div>
  );
}
