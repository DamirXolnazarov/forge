import Image from "next/image";
import { cn } from "@/lib/cn";

export default function Emblem({
  size = 64,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("glitch-pulse relative inline-flex", className)}
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo.png"
        alt="Forge"
        width={size}
        height={size}
        priority
        className="h-full w-full object-contain"
      />
    </div>
  );
}
