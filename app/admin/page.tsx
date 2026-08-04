import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { MessageSquare } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-2xl font-bold text-[var(--color-text-primary)]"
        style={{ fontFamily: "var(--font-jakarta)" }}
      >
        Admin Panel
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/admin/feedback">
          <div className="bg-[var(--color-surface)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow flex items-center gap-4 card-hover">
            <div className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-primary)]/10 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-[var(--color-primary)]" />
            </div>
            <div>
              <p className="font-semibold text-[var(--color-text-primary)]">Feedback</p>
              <p className="text-sm text-[var(--color-text-muted)]">View and manage all submissions</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
