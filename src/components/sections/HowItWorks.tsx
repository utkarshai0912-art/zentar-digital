"use client";

import Section, { SectionHeader } from "@/components/ui/Section";

const steps = [
  {
    num: "01",
    title: "15-minute lead audit",
    desc: "We check where calls, WhatsApp messages, or IndiaMART leads currently slip through the cracks.",
  },
  {
    num: "02",
    title: "Hindi & Hinglish scripting",
    desc: "We write natural call and WhatsApp flows using your real service list, city zones, and pricing rules.",
  },
  {
    num: "03",
    title: "System & CRM integration",
    desc: "We connect your phone routing, WhatsApp Business, Justdial/IndiaMART leads, and owner Google Sheet.",
  },
  {
    num: "04",
    title: "QA calls & go-live",
    desc: "We run 10 real test scenarios in Hindi and English, launch in 7 days, and review results weekly.",
  },
];

export default function HowItWorks() {
  return (
    <Section id="process" className="bg-background">
      <SectionHeader
        badge="Process"
        title="From audit to live system in seven days"
        subtitle="Simple four-step rollout with zero disruption to your field technicians"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step) => (
          <div key={step.num} className="surface-card rounded-xl p-6">
            <p className="text-xs font-mono tabular-nums text-primary mb-4">
              {step.num}
            </p>
            <h3 className="text-base font-medium text-foreground mb-2">
              {step.title}
            </h3>
            <p className="text-sm text-secondary leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
