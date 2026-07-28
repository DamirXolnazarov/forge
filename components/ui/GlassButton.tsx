"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "warm";
type Size = "md" | "lg";

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "text-accent border-accent/30 bg-accent/[0.12] hover:shadow-glow-accent",
  ghost:
    "text-foreground hover:border-white/25",
  warm:
    "text-accent-warm border-accent-warm/40 bg-accent-warm/[0.14] hover:shadow-glow-warm",
};

const sizeStyles: Record<Size, string> = {
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "btn-glass inline-flex items-center justify-center gap-2 font-mono font-medium tracking-wide",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

GlassButton.displayName = "GlassButton";

export default GlassButton;
