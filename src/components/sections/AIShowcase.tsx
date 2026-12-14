"use client";

import { PhoneCall, MessageSquare, FileSpreadsheet, CalendarCheck, RefreshCw } from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";

const sources = [
  { label: "Missed phone calls", detail: "Direct & Google Maps callers" },
  { label: "IndiaMART & Justdial", detail: "Marketplace lead webhooks" },
  { label: "Meta & website forms", detail: "Local ad and page inquiries" },
];

const outputs = [
  { icon: CalendarCheck, label: "Booked site visits", detail: "Confirmed slot on calendar" },
  { icon: FileSpreadsheet, label: "Google Sheet & CRM", detail: "Every lead logged with city & trade" },
  { icon: RefreshCw, label: "3-step quote follow-up", detail: "Automated Day 1, 3, and 7 nudges" },
];

export default function AIShowcase() {
  return (
    <Section id="showcase" className="bg-surface">
      <SectionHeader
        badge="Architecture"
        title="One pipeline from incoming inquiry to booked visit"
        subtitle="Every call and marketplace lead enters the same Hindi and English qualification loop"
      />

      <div className="grid lg:grid-cols-3 gap-6 items-stretch">
        {/* Column 1: Sources */}
        <div className="surface-card rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-mono text-muted mb-4">01 · Lead sources</p>
            <div className="space-y-3">
              {sources.map((src) => (
                <div key={src.label} className="surface-raised rounded-xl p-4">
                  <p className="text-sm font-medium text-foreground">{src.label}</p>
                  <p className="text-xs text-secondary mt-1">{src.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Zentar Engine */}
        <div className="surface-card rounded-2xl p-6 border-primary/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-mono text-primary">02 · Zentar engine</p>
              <span className="text-xs font-mono text-muted">IST · 24/7</span>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl p-4 bg-surface border border-border">
                <div className="flex items-center gap-2 mb-1.5">
                  <PhoneCall className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  <p className="text-sm font-medium text-foreground">Hindi & English Voice AI</p>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Greets callers naturally, captures area and issue, and transfers urgent calls when needed.
                </p>
              </div>
              <div className="rounded-xl p-4 bg-surface border border-border">
                <div className="flex items-center gap-2 mb-1.5">
                  <MessageSquare className="w-4 h-4 text-positive" strokeWidth={1.5} />
                  <p className="text-sm font-medium text-foreground">Instant WhatsApp qualifier</p>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Replies in under 30 seconds with rate-card context, slot timing, and location pin request.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-4 pt-4 border-t border-border text-xs font-mono text-muted">
            Zero manual copy-paste by your office staff
          </p>
        </div>

        {/* Column 3: Outcomes */}
        <div className="surface-card rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-mono text-muted mb-4">03 · Owner outputs</p>
            <div className="space-y-3">
              {outputs.map((out) => (
                <div key={out.label} className="surface-raised rounded-xl p-4 flex items-start gap-3">
                  <out.icon className="w-4 h-4 text-secondary mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{out.label}</p>
                    <p className="text-xs text-secondary mt-0.5">{out.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
