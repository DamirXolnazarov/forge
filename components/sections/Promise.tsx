"use client";

import { motion } from "framer-motion";

const outcomes = [
  "Continuity",
  "Momentum",
  "Structure",
  "Visibility",
  "Progress",
  "Shipping",
];

export default function PromiseSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-center">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-10 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
      >
        What you get instead
      </motion.p>

      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
        {outcomes.map((word, i) => (
          <motion.span
            key={word}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="font-display text-xl font-bold uppercase tracking-wide text-foreground sm:text-2xl"
          >
            {word}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
