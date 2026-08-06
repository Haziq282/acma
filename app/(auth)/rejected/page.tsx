import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function RejectedPage() {
  return (
    <div className="w-full max-w-md text-center">
      <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-xl)] border border-[var(--color-border)] shadow-[var(--shadow-lg)] p-10">
        <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-8 h-8 text-red-400" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3" style={{ fontFamily: "var(--font-jakarta)" }}>
          Application Not Approved
        </h1>
        <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-6">
          Your application was not approved. Please join our WhatsApp group and contact the admin for assistance.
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
      </div>
    </div>
  );
}
