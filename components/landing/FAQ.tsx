"use client";

import { Accordion } from "@/components/ui/Accordion";

const faqs = [
  { id: "1", trigger: "Which exams does ACMA cover?", content: "ACMA covers Cadet College entrance tests, MDCAT, CSS/PMS, ISSB preparation, and other competitive exams for Pakistani students." },
  { id: "2", trigger: "Is ACMA free to use?", content: "ACMA offers a free tier with access to core practice questions. Premium plans unlock the full question bank, AI explanations, and detailed analytics." },
  { id: "3", trigger: "How does the AI feedback work?", content: "After each answer, our AI explains why your answer was right or wrong, links it to the underlying concept, and suggests what to revise next." },
  { id: "4", trigger: "Can I use ACMA on my phone?", content: "Yes — ACMA is fully responsive and works on any device including mobile phones and tablets." },
  { id: "5", trigger: "How often is the question bank updated?", content: "We add new questions every week based on past papers, syllabus updates, and expert educator contributions." },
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
