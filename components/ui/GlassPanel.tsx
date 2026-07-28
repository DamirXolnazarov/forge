import { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  warm?: boolean;
  chamfer?: boolean;
}

export default function GlassPanel({
  className,
  warm = false,
  chamfer = true,
  children,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "glass-panel",
        chamfer && "chamfer",
        warm && "border-accent-warm/30 shadow-glow-warm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
