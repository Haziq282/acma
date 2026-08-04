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
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: sbError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });

    if (sbError) {
      setError(sbError.message);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-[var(--color-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] p-8">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <span
              className="text-2xl font-extrabold text-[var(--color-primary)]"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              ACMA
            </span>
          </Link>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Create your free account
          </p>
        </div>

        {success ? (
          <Alert variant="success" title="Check your email">
            We sent a confirmation link to <strong>{email}</strong>. Click it to activate your account.
          </Alert>
        ) : (
          <form onSubmit={handleSignup} className="flex flex-col gap-5">
            <Input
              label="Full Name"
              type="text"
              placeholder="Ahmed Raza"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              placeholder="Min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
              helperText="At least 8 characters"
              errorText={error || undefined}
            />

            <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-full">
              {loading ? "Creating account…" : "Create Account"}
            </Button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-[var(--color-text-muted)]">
          Already have an account?{" "}
          <Link href="/login" className="text-[var(--color-primary)] font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
