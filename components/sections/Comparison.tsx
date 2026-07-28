"use client";

import { motion } from "framer-motion";
import ChamferedCard from "@/components/ui/ChamferedCard";

const rows = [
  {
    without: "You re-explain your codebase every new session",
    withForge: "Forge remembers your repo across sessions",
  },
  {
    without: "Progress happens invisibly, if at all",
    withForge: "Every session ends with a clear report",
  },
  {
    without: "One thread, one task, then it forgets",
    withForge: "Three agents plan, build, and review together",
  },
  {
    without: "You're the project manager by default",
    withForge: "Structure and sequencing are handled for you",
  },
];

export default function Comparison() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="mb-12 text-center font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
        What actually changes
      </h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <ChamferedCard className="p-6">
          <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-destructive">
            Without Forge
          </h3>
          <ul className="space-y-5">
            {rows.map((row, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="text-sm leading-relaxed text-muted-foreground"
              >
                {row.without}
              </motion.li>
            ))}
          </ul>
        </ChamferedCard>

        <ChamferedCard glow="accent" className="border-accent/30 p-6">
          <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            With Forge
          </h3>
          <ul className="space-y-5">
            {rows.map((row, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="text-sm leading-relaxed text-foreground"
              >
                {row.withForge}
              </motion.li>
            ))}
          </ul>
        </ChamferedCard>
      </div>
    </section>
  );
}
