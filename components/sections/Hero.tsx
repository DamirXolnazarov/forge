"use client";

import { motion } from "framer-motion";
import Emblem from "@/components/ui/Emblem";
import GlassButton from "@/components/ui/GlassButton";
import ShapeGrid from "@/components/effects/ShapeGrid";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Ambient backdrop: quiet, off to the diagonal, brightens where you hover */}
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="pointer-events-auto h-full w-full">
          <ShapeGrid
            direction="diagonal"
            speed={0.35}
            squareSize={42}
            shape="square"
            borderColor="rgba(0, 255, 136, 0.08)"
            hoverFillColor="rgba(0, 255, 136, 0.12)"
            hoverTrailAmount={6}
          />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="logo-glow-shell mb-8">
          <Emblem size={72} className="relative z-10" />
        </div>

        <h1 className="font-display text-4xl font-bold uppercase tracking-wide text-foreground sm:text-6xl">
          Your <span className="neon-ai">AI</span> software team.
        </h1>

        <p className="mt-6 max-w-xl text-balance font-body text-base text-muted-foreground sm:text-lg">
          Give Forge a goal. Build faster. Stay focused.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <GlassButton variant="primary" size="lg" className="glitch-pulse">
            Join waitlist
          </GlassButton>
          <GlassButton variant="ghost" size="lg">
            See the vision
          </GlassButton>
        </div>
      </motion.div>

    </section>
  );
}