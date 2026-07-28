"use client";

import { useState, FormEvent } from "react";
import GlassPanel from "@/components/ui/GlassPanel";
import GlassButton from "@/components/ui/GlassButton";

type Status = "idle" | "loading" | "success" | "error";

const projectTypes = [
  "SaaS product",
  "Internal tool",
  "Side project",
  "Client work",
  "Other",
];

export default function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [building, setBuilding] = useState("");
  const [projectType, setProjectType] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, building, projectType }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Try again.");
        return;
      }

      setStatus("success");
      setMessage("You're on the list. We'll be in touch.");
      setEmail("");
      setBuilding("");
      setProjectType("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Try again.");
    }
  }

  return (
    <GlassPanel className={compact ? "p-6" : "p-8"}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="chamfer-sm border border-border bg-[#121629] px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
          />
        </div>

        {!compact && (
          <>
            <div className="flex flex-col gap-2">
              <label htmlFor="building" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                What are you building? (optional)
              </label>
              <input
                id="building"
                type="text"
                value={building}
                onChange={(e) => setBuilding(e.target.value)}
                placeholder="A few words about your project"
                className="chamfer-sm border border-border bg-[#121629] px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="projectType" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Project type (optional)
              </label>
              <select
                id="projectType"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="chamfer-sm border border-border bg-[#121629] px-4 py-2.5 text-sm text-foreground focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
              >
                <option value="">Select one</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <GlassButton type="submit" variant="primary" disabled={status === "loading"} className="mt-2">
          {status === "loading" ? "Joining…" : "Join waitlist"}
        </GlassButton>

        {message && (
          <p
            className={`font-mono text-xs ${
              status === "success" ? "text-accent" : "text-destructive"
            }`}
            role="status"
          >
            {message}
          </p>
        )}
      </form>
    </GlassPanel>
  );
}
