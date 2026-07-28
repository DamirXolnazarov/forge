"use client";

import { useEffect, useState } from "react";
import Emblem from "@/components/ui/Emblem";
import GlassButton from "@/components/ui/GlassButton";
import { cn } from "@/lib/cn";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "glass border-b border-white/5 py-3" : "py-5"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-2.5">
          <Emblem size={28} />
          <span className="font-display text-sm font-bold uppercase tracking-[0.15em]">
            Forge
          </span>
        </div>

        <GlassButton variant="primary" size="md" onClick={scrollToWaitlist}>
          Join waitlist
        </GlassButton>
      </div>
    </nav>
  );
}
