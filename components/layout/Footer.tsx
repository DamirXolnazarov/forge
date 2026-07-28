import Emblem from "@/components/ui/Emblem";
import WaitlistForm from "@/components/sections/WaitlistForm";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 px-6 py-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 text-center">
        <Emblem size={40} />

        <p className="max-w-md font-display text-lg font-bold uppercase tracking-wide text-foreground">
          Stop starting over. Start shipping.
        </p>

        <div className="w-full max-w-sm">
          <WaitlistForm compact />
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
          © {new Date().getFullYear()} Forge. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
