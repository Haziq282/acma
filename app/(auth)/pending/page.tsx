import Link from "next/link";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function PendingPage() {
  return (
    <div className="w-full max-w-md text-center">
      <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-xl)] border border-[var(--color-border)] shadow-[var(--shadow-lg)] p-10">
        <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-6">
          <Clock className="w-8 h-8 text-amber-400" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3" style={{ fontFamily: "var(--font-jakarta)" }}>
          Approval Pending
        </h1>
        <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-6">
          Your account is awaiting admin approval. Join our WhatsApp group — the admin will verify your membership and approve your account.
        </p>
        <a
          href="https://chat.whatsapp.com/HYkBmANpvm1BD4awon23Rw"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full mb-4"
        >
          <Button variant="primary" size="lg" className="w-full gap-2" style={{ background: "#25D366" }}>
            Join ACMA WhatsApp Group
          </Button>
        </a>
        <Link href="/login">
          <Button variant="outline" size="md" className="w-full">Back to Sign In</Button>
        </Link>
        <p className="text-xs text-[var(--color-text-muted)] mt-4">
          Approvals are processed once your group membership is confirmed.
        </p>
      </div>
    </div>
  );
}
