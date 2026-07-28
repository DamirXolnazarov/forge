const statuses = [
  "Early access only",
  "Built for founders",
  "GitHub-first",
  "Private beta",
  "Serious builders only",
];

export default function StatusStrip() {
  return (
    <section className="border-y border-border bg-muted/40 py-4">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6">
        {statuses.map((status, i) => (
          <div key={status} className="flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background:
                  i % 2 === 0 ? "var(--accent-tertiary)" : "var(--accent-secondary)",
              }}
            />
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
              {status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
