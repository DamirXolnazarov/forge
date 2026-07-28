"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  Database,
  GitCommit,
  MonitorCheck,
  RefreshCw,
  Rocket,
  ScrollText,
  ShieldCheck,
  Users,
  LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

interface Feature {
  name: string;
  code: string;
  icon: LucideIcon;
}

const features: Feature[] = [
  { name: "Repository memory", code: "# 01", icon: Database },
  { name: "Multi-session continuity", code: "# 02", icon: RefreshCw },
  { name: "Progress reports", code: "# 03", icon: ScrollText },
  { name: "Commit management", code: "# 04", icon: GitCommit },
  { name: "Reviewer agent", code: "# 05", icon: ShieldCheck },
  { name: "Browser QA", code: "# 06", icon: MonitorCheck },
  { name: "Deployment handoff", code: "# 07", icon: Rocket },
  { name: "Team workspace", code: "# 08", icon: Users },
];

export default function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Coming soon
        </p>
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
          What&apos;s being built next
        </h2>
      </div>

      <div className="flex w-full items-center justify-center overflow-x-auto pb-2">
        <FeatureHoverExpand features={features} />
      </div>
    </section>
  );
}

const FeatureHoverExpand = ({
  features,
  className,
}: {
  features: Feature[];
  className?: string;
}) => {
  const [activeFeature, setActiveFeature] = useState<number | null>(0);

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className={cn("relative w-full max-w-6xl px-2", className)}
    >
      <div className="flex w-full items-center justify-center gap-1.5">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const isActive = activeFeature === index;

          return (
            <motion.div
              key={feature.name}
              className="chamfer relative cursor-pointer overflow-hidden border border-border bg-card"
              initial={{ width: "2.5rem", height: "18rem" }}
              animate={{
                width: isActive ? "16rem" : "2.75rem",
                height: "18rem",
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              onClick={() => setActiveFeature(index)}
              onHoverStart={() => setActiveFeature(index)}
            >
              {/* Circuit-grid backdrop, brightens on active */}
              <div
                className={cn(
                  "bg-circuit absolute inset-0 transition-opacity duration-300",
                  isActive ? "opacity-100" : "opacity-40"
                )}
              />

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"
                  />
                )}
              </AnimatePresence>

              <AnimatePresence>
                {isActive ? (
                  <motion.div
                    key="expanded"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute flex h-full w-full flex-col justify-between p-5"
                  >
                    <Icon className="h-6 w-6 text-accent-tertiary" strokeWidth={1.5} />
                    <div>
                      <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                        {feature.code}
                      </p>
                      <p className="font-display text-sm font-bold uppercase leading-tight tracking-wide text-foreground">
                        {feature.name}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="collapsed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute flex h-full w-full items-center justify-center"
                  >
                    <Icon className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

/**
 * Adapted from Skiper 52 (HoverExpand_001) by @gurvinder-singh02 — https://gxuri.me
 * Original: Framer Motion hover-expand image gallery.
 * Adaptation: image slides replaced with icon + feature-name panels for a
 * "coming soon" showcase, restyled with chamfered corners and the Forge
 * circuit-grid/glass system in place of rounded image crops. Attribution
 * retained per Skiper UI free license.
 */
