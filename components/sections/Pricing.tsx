"use client";

import { motion } from "framer-motion";
import GlassPanel from "@/components/ui/GlassPanel";
import GlassButton from "@/components/ui/GlassButton";

const tiers = [
  {
    name: "Waitlist",
    price: "Free",
    cadence: "",
    perks: [
      "Early access invite",
      "1 project on invite",
      "Community updates",
    ],
    cta: "Join waitlist",
    variant: "ghost" as const,
    warm: false,
  },
  {
    name: "Pro",
    price: "$19",
    cadence: "/mo",
    perks: [
      "Unlimited projects",
      "All 3 agents",
      "Priority build queue",
      "GitHub integration",
      "Email support",
    ],
    cta: "Get started",
    variant: "warm" as const,
    warm: true,
  },
  {
    name: "Studio",
    price: "$49",
    cadence: "/mo",
    perks: [
      "Everything in Pro",
      "Up to 5 seats",
      "Multi-repo workspace",
      "Shared session reports",
      "Priority onboarding",
    ],
    cta: "Get started",
    variant: "ghost" as const,
    warm: false,
  },
];

export default function Pricing() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Pricing
        </p>
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
          Simple, honest tiers
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {tiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={tier.warm ? "sm:-translate-y-3" : ""}
          >
            <GlassPanel
              warm={tier.warm}
              className="flex h-full flex-col p-7"
            >
              {tier.warm && (
                <span className="mb-4 w-fit rounded-full border border-accent-warm/40 bg-accent-warm/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-accent-warm">
                  Recommended
                </span>
              )}

              <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                {tier.name}
              </h3>

              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold">{tier.price}</span>
                {tier.cadence && (
                  <span className="font-mono text-sm text-muted-foreground">{tier.cadence}</span>
                )}
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                      style={{ background: tier.warm ? "var(--accent-warm)" : "var(--accent)" }}
                    />
                    {perk}
                  </li>
                ))}
              </ul>

              <GlassButton variant={tier.variant} className="mt-8 w-full">
                {tier.cta}
              </GlassButton>
            </GlassPanel>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
