"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "#features", label: "Features" },
  { href: "#testimonials", label: "Students" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-navy)]/90 backdrop-blur-md">
      <div className="container-page flex items-center justify-between h-16">

        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
            <span className="text-white text-xs font-black">A</span>
          </div>
          <span className="text-white font-extrabold text-lg tracking-tight" style={{ fontFamily: "var(--font-jakarta)" }}>
            ACMA
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-4 py-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] rounded-[var(--radius-md)] hover:bg-[var(--color-surface-2)] transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/signup">
            <Button variant="primary" size="sm">Get Started</Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-[var(--color-text-muted)] hover:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-navy)] px-4 py-4 flex flex-col gap-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="px-3 py-2.5 text-sm text-[var(--color-text-secondary)] hover:text-white rounded-[var(--radius-md)] hover:bg-[var(--color-surface-2)] transition-colors">
              {l.label}
            </Link>
          ))}
          <div className="flex gap-2 mt-2">
            <Link href="/login" className="flex-1"><Button variant="secondary" size="sm" className="w-full">Sign In</Button></Link>
            <Link href="/signup" className="flex-1"><Button variant="primary" size="sm" className="w-full">Get Started</Button></Link>
          </div>
        </div>
      )}
    </header>
  );
}
