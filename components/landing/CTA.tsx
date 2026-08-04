import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 bg-[var(--color-navy-deep)] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,76,42,0.4)_0%,transparent_70%)]" />
      <div className="container-page relative z-10 text-center max-w-2xl mx-auto">
        <h2
          className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          Your exam is waiting.{" "}
          <span className="text-[var(--color-accent)]">Are you ready?</span>
        </h2>
        <p className="text-white/70 text-lg mb-10">
          Join thousands of Pakistani students already preparing smarter with ACMA.
        </p>
        <Link href="/signup">
          <Button size="xl" variant="gold" className="gap-2">
            Create Free Account <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
