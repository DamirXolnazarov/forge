"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import MagicRings from "@/components/effects/MagicRings";

export default function SleepMode() {
  const zzzRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animation: any;

    (async () => {
      const anime = (await import("animejs")).default;
      if (!zzzRef.current) return;

      const letters = zzzRef.current.querySelectorAll(".zzz-letter");

      animation = anime({
        targets: letters,
        translateY: [0, -14, 0],
        opacity: [0.3, 1, 0.3],
        scale: [0.85, 1.1, 0.85],
        easing: "easeInOutSine",
        duration: 2400,
        delay: anime.stagger(400),
        loop: true,
      });
    })();

    return () => animation?.pause();
  }, []);

  return (
    <section className="relative mx-auto flex max-w-4xl flex-col items-center overflow-hidden px-6 py-32 text-center">
      {/* Ambient ring glow behind the moment, quiet and slow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-50">
        <MagicRings
          color="#de7356"
          colorTwo="#ff00ff"
          ringCount={4}
          speed={0.4}
          attenuation={14}
          lineThickness={1.5}
          baseRadius={0.28}
          radiusStep={0.09}
          opacity={0.7}
          noiseAmount={0.04}
          followMouse={false}
        />
      </div>

      <div ref={zzzRef} className="relative z-10 mb-8 flex items-end gap-1" aria-hidden="true">
        {["Z", "Z", "Z"].map((letter, i) => (
          <span
            key={i}
            className="zzz-letter font-display font-bold text-accent-warm"
            style={{ fontSize: `${1.5 + i * 0.4}rem` }}
          >
            {letter}
          </span>
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 font-display text-2xl font-bold uppercase tracking-wide sm:text-4xl"
      >
        It builds while you sleep.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
        className="relative z-10 mt-4 max-w-md text-sm leading-relaxed text-muted-foreground"
      >
        Kick off a session before bed. Wake up to a report — what shipped, what changed, what&apos;s next.
      </motion.p>
    </section>
  );
}