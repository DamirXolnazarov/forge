import { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface ChamferedCardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: "accent" | "secondary" | "warm" | "none";
}

const glowStyles = {
  accent: "hover:shadow-glow-accent hover:border-accent/40",
  secondary: "hover:shadow-glow-secondary hover:border-accent-secondary/40",
  warm: "hover:shadow-glow-warm hover:border-accent-warm/40",
  none: "",
};

export default function ChamferedCard({
  className,
  glow = "none",
  children,
  ...props
}: ChamferedCardProps) {
  return (
    <div
      className={cn(
        "chamfer bg-card border border-border transition-all duration-300",
        glowStyles[glow],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
