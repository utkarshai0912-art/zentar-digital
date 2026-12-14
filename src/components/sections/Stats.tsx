"use client";

import Section from "@/components/ui/Section";

const benchmarks = [
  { figure: "<30s", label: "WhatsApp lead reply", context: "vs 4+ hr manual callback" },
  { figure: "24/7", label: "Hindi and English voice", context: "Covers nights and Sundays" },
  { figure: "7 days", label: "Setup to go-live", context: "No coding by your staff" },
  { figure: "3x", label: "Quote follow-ups", context: "Day 1, Day 3, and Day 7" },
];

export default function Stats() {
  return (
    <Section className="py-16 md:py-20 bg-surface">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-mono text-muted mb-2">System benchmarks</p>
          <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-foreground">
            Built for speed-to-lead in local trades
          </h2>
        </div>
        <p className="text-sm text-secondary">
          Target response standards configured for every client account
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {benchmarks.map((item) => (
          <div key={item.label} className="surface-card rounded-xl p-6">
            <p className="text-xs text-muted mb-3">{item.label}</p>
            <p className="text-3xl font-medium font-mono tabular-nums text-foreground">
              {item.figure}
            </p>
            <p className="mt-2 text-xs text-secondary">{item.context}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
