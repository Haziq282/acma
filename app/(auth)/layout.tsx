export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-navy-deep)] flex items-center justify-center p-4">
      {children}
    </div>
  );
}
