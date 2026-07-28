"use client";

import { motion } from "framer-motion";

const steps = [
  "Private beta",
  "GitHub connection",
  "Session reports",
  "Multi-agent workflows",
  "Browser testing",
  "Team mode",
  "Deployment support",
];

export default function Roadmap() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Roadmap
        </p>
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
          The build order
        </h2>
      </div>

      <div className="relative overflow-x-auto pb-4">
        <div className="relative flex min-w-[720px] items-start justify-between px-2 sm:min-w-0">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-5 h-px bg-border" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ originX: 0 }}
            className="absolute left-0 top-5 h-px w-full bg-gradient-to-r from-accent via-accent-tertiary to-accent-secondary"
          />

          {steps.map((step, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative z-10 flex w-24 flex-col items-center text-center"
            >
              <div
                className={`chamfer-sm mb-3 flex h-10 w-10 items-center justify-center border font-mono text-xs font-medium ${
                  i === 0
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border bg-background text-muted-foreground"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <p className="text-xs leading-snug text-muted-foreground">{step}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
