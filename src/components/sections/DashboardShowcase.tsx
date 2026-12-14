"use client";

import Section, { SectionHeader } from "@/components/ui/Section";

const funnelBars = [
  { stage: "Incoming calls & portal leads", count: 140, width: "100%", accent: false },
  { stage: "Answered / WhatsApp replied <30s", count: 136, width: "97%", accent: false },
  { stage: "Qualified with city & job scope", count: 84, width: "60%", accent: false },
  { stage: "Site visits booked on calendar", count: 42, width: "30%", accent: true },
];

const recentRows = [
  { lead: "Mahesh Tiwari", source: "Missed call", status: "Slot booked · 11:00 AM", tone: "text-positive" },
  { lead: "Sunita Gupta", source: "IndiaMART", status: "Quote follow-up Day 3", tone: "text-primary" },
  { lead: "Rohan Electricals", source: "Justdial", status: "Qualified · Civil Lines", tone: "text-foreground" },
  { lead: "Deepak Yadav", source: "Old lead list", status: "Reactivated · Callback", tone: "text-positive" },
];

export default function DashboardShowcase() {
  return (
    <Section id="dashboards" className="bg-surface">
      <SectionHeader
        badge="Owner visibility"
        title="One simple weekly funnel instead of messy spreadsheets"
        subtitle="Track how many inquiries arrived, how fast they received a reply, and how many turned into site visits"
      />

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Main Funnel Chart (8 cols) */}
        <div className="lg:col-span-7 surface-card rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-border">
              <div>
                <p className="text-sm font-medium text-foreground">Sample weekly lead conversion</p>
                <p className="text-xs text-muted mt-0.5">Illustrative contractor pipeline benchmark</p>
              </div>
              <span className="text-xs font-mono text-muted">7-day view</span>
            </div>

            <div className="space-y-5">
              {funnelBars.map((bar) => (
                <div key={bar.stage}>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-secondary">{bar.stage}</span>
                    <span className="font-mono tabular-nums text-foreground">{bar.count}</span>
                  </div>
                  <div className="h-3 rounded-md bg-surface overflow-hidden border border-border">
                    <div
                      className={`h-full rounded-md ${bar.accent ? "bg-primary" : "bg-[#3a3630]"}`}
                      style={{ width: bar.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 pt-4 border-t border-border text-xs text-muted">
            Numbers above show an illustrative funnel structure used inside client reporting sheets
          </p>
        </div>

        {/* Right: Recent Activity Table (5 cols) */}
        <div className="lg:col-span-5 surface-card rounded-2xl p-6">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
            <p className="text-sm font-medium text-foreground">Live lead sheet rows</p>
            <span className="text-xs font-mono text-muted">Auto-synced</span>
          </div>

          <div className="divide-y divide-border">
            {recentRows.map((row) => (
              <div key={row.lead} className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-foreground">{row.lead}</p>
                  <p className="text-xs text-muted mt-0.5">{row.source}</p>
                </div>
                <span className={`text-xs font-mono ${row.tone} text-right`}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
