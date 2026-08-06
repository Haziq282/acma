"use client";

import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { createClient } from "@/lib/supabase-client";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [exam, setExam] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { data, error: sbError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });

    if (sbError) {
      setError(sbError.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      await supabase.from("profiles").upsert({
        id: data.user.id,
        full_name: fullName,
        email,
        phone,
        exam_target: exam,
        status: "pending",
      });
    }

    setSuccess(true);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] border border-[var(--color-border)] p-8">
        <div className="text-center mb-8">
          <Link href="/">
            <span className="text-2xl font-extrabold text-[var(--color-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
              ACMA
            </span>
          </Link>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">Create your free account</p>
        </div>

        {success ? (
          <div className="flex flex-col gap-4">
            <Alert variant="success" title="Account created!">
              Your account is pending approval. Join our WhatsApp group to get notified when you&apos;re approved.
            </Alert>
            <a href="https://chat.whatsapp.com/HYkBmANpvm1BD4awon23Rw" target="_blank" rel="noopener noreferrer" className="block w-full">
              <Button variant="primary" size="lg" className="w-full gap-2" style={{ background: "#25D366" }}>
                Join ACMA WhatsApp Group
              </Button>
            </a>
            <p className="text-xs text-center text-[var(--color-text-muted)]">
              You&apos;ll be approved once the admin verifies your membership.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <Input label="Full Name" type="text" placeholder="Ahmed Raza" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            <Input label="Email address" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input label="Phone Number" type="tel" placeholder="03001234567" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-[var(--color-text-secondary)]">Target College</label>
              <select
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-3)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              >
                <option value="">Select your target college</option>
                <option value="cch">Cadet College Hasanabdal (CCH)</option>
                <option value="ccp">Cadet College Petaro (CCP)</option>
                <option value="ccr">Cadet College Rasmanu (CCR)</option>
                <option value="ccl">Cadet College Larkana (CCL)</option>
                <option value="pma">PMA Kakul</option>
                <option value="other">Other Cadet / Military College</option>
              </select>
            </div>
            <Input label="Password" type="password" placeholder="Min. 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} required errorText={error || undefined} />
            <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-full mt-1">
              {loading ? "Creating account…" : "Create Account"}
            </Button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-[var(--color-text-muted)]">
          Already have an account?{" "}
          <Link href="/login" className="text-[var(--color-primary)] font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
