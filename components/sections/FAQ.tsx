"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import ChamferedCard from "@/components/ui/ChamferedCard";

const faqs = [
  {
    q: "What is Forge, exactly?",
    a: "An AI software team — Planner, Builder, and Reviewer agents that work from a goal you set, inside your own GitHub repo.",
  },
  {
    q: "Do I need to know how to code?",
    a: "Forge is built for founders and builders who understand their product, not necessarily every line of code. You set direction; Forge handles execution.",
  },
  {
    q: "How is this different from a coding assistant?",
    a: "Assistants forget between sessions. Forge tracks your repo's history, plans multi-step work, and reports back — closer to a team than a tool.",
  },
  {
    q: "When does private beta open?",
    a: "We're inviting waitlist members in small batches, starting with GitHub-connected projects. Join the list to get a spot in line.",
  },
  {
    q: "What will it cost?",
    a: "Waitlist access is free. Pro and Studio tiers launch alongside private beta at $19/mo and $49/mo.",
  },
  {
    q: "Which GitHub setups are supported?",
    a: "Single-repo projects to start, with multi-repo workspaces coming for Studio. Public and private repos are both supported.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="mb-12 text-center font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
        Questions
      </h2>

      <div className="flex flex-col gap-3">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <ChamferedCard key={faq.q} className="overflow-hidden">
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-mono text-sm text-foreground">{faq.q}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 text-muted-foreground"
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </ChamferedCard>
          );
        })}
      </div>
    </section>
  );
}
