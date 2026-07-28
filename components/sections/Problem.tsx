"use client";

import { motion } from "framer-motion";
import ChamferedCard from "@/components/ui/ChamferedCard";

const problems = [
  {
    title: "Projects stall out",
    body: "Momentum dies between sessions. You come back and can't remember where you left off, so you don't come back.",
  },
  {
    title: "Context resets constantly",
    body: "Every new chat starts from zero. You re-explain the same architecture, the same decisions, over and over.",
  },
  {
    title: "Tools forget everything",
    body: "AI assistants that don't track what shipped, what broke, or what's left leave you doing the project management yourself.",
  },
  {
    title: "Progress is invisible",
    body: "No trail of what happened overnight, what changed, or why. You're left guessing at your own codebase.",
  },
];

export default function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-center font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl"
      >
        The problem isn&apos;t ideas.
      </motion.h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {problems.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
          >
            <ChamferedCard glow="secondary" className="h-full p-6">
              <h3 className="mb-2 font-mono text-sm uppercase tracking-wide text-accent-secondary">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </ChamferedCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
