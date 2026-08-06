import Link from "next/link";
import { MessageSquare, Users } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
        Admin Panel
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/admin/users">
          <div className="card-hover bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6 shadow-[var(--shadow-sm)] flex items-center gap-4">
            <div className="w-12 h-12 rounded-[var(--radius-md)] bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="font-semibold text-[var(--color-text-primary)]">Student Applications</p>
              <p className="text-sm text-[var(--color-text-muted)]">Approve or reject student signups</p>
            </div>
          </div>
        </Link>

        <Link href="/admin/feedback">
          <div className="card-hover bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6 shadow-[var(--shadow-sm)] flex items-center gap-4">
            <div className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-[var(--color-primary-light)]" />
            </div>
            <div>
              <p className="font-semibold text-[var(--color-text-primary)]">Feedback</p>
              <p className="text-sm text-[var(--color-text-muted)]">View and manage submissions</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
