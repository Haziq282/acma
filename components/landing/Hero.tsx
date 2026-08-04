"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Shield, Zap, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[var(--color-navy)]">

      {/* Radial glow backgrounds */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse,rgba(22,163,74,0.18)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(245,158,11,0.10)_0%,transparent_70%)] pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="container-page relative z-10 py-24">
        <div className="max-w-4xl mx-auto text-center">

          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] text-sm font-medium mb-8">
            <Zap className="w-3.5 h-3.5" />
            Pakistan&apos;s first AI-powered exam prep platform
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6" style={{ fontFamily: "var(--font-jakarta)" }}>
            Ace{" "}
            <span className="text-gradient-green">Cadet College</span>,{" "}
            <br className="hidden md:block" />
            MDCAT &amp;{" "}
            <span className="text-gradient-gold">CSS</span>
          </h1>

          <p className="text-xl text-[var(--color-text-secondary)] leading-relaxed mb-10 max-w-2xl mx-auto">
            Adaptive AI practice tests, instant explanations, and deep analytics — built specifically for Pakistani students who want to get in.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Link href="/signup">
              <Button size="xl" variant="gold" className="w-full sm:w-auto">
                Start Free Today <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="xl" variant="outline" className="w-full sm:w-auto">
                See How It Works
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--color-text-muted)]">
            {[
              { icon: Star, text: "5,000+ students" },
              { icon: Shield, text: "No credit card required" },
              { icon: Zap, text: "Start in 30 seconds" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-[var(--color-primary)]" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
