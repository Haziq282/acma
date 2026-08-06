"use client";

import { Accordion } from "@/components/ui/Accordion";

const faqs = [
  { id: "1", trigger: "Which cadet colleges does ACMA cover?", content: "ACMA covers entrance tests for all major cadet and military colleges in Pakistan including CCH (Hasanabdal), CCP (Petaro), CCR (Rasmanu), CCL (Larkana), PMA Kakul, and other cadet institutions." },
  { id: "2", trigger: "What subjects are included?", content: "Our question bank covers Mathematics, English, General Science, Islamiat, Pakistan Studies, Urdu, IQ & Mental Ability, and General Knowledge — all subjects tested in cadet college entry exams." },
  { id: "3", trigger: "Is ACMA free to use?", content: "ACMA requires joining our WhatsApp group and getting approved by the admin. Once approved, you get access to the full platform." },
  { id: "4", trigger: "How does approval work?", content: "After signing up, join our WhatsApp group. The admin will verify your membership and approve your account — usually within 24 hours." },
  { id: "5", trigger: "Can I use ACMA on my phone?", content: "Yes — ACMA is fully responsive and works perfectly on mobile phones and tablets." },
  { id: "6", trigger: "How often is the question bank updated?", content: "We add new past paper questions and practice MCQs every week based on the latest cadet college exams." },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-[var(--color-navy)]">
      <div className="container-page max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] text-[var(--color-text-muted)] text-xs font-semibold uppercase tracking-widest mb-4">
            FAQ
          </div>
          <h2 className="text-4xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
            Common questions
          </h2>
        </div>
        <Accordion items={faqs} />
      </div>
    </section>
  );
}
