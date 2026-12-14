"use client";

import Section, { SectionHeader } from "@/components/ui/Section";

const blueprints = [
  {
    tag: "AC & HVAC",
    title: "Missed-call recovery during site work",
    problem: "Technicians on rooftops miss 30 to 40 percent of incoming service calls.",
    fix: "AI answers in Hindi or English or sends an instant WhatsApp booking link within seconds.",
  },
  {
    tag: "Solar & Roofing",
    title: "Pending quotation follow-up",
    problem: "Homeowners request a site estimate and go silent without a structured check-in.",
    fix: "Automated Day 1, Day 3, and Day 7 WhatsApp follow-ups answer questions and book visits.",
  },
  {
    tag: "Plumbing & Electrical",
    title: "IndiaMART & Justdial speed-to-lead",
    problem: "Shared directory leads go to whichever contractor calls or texts back first.",
    fix: "Automated Hindi/English greeting qualifies area and urgency before competitors respond.",
  },
  {
    tag: "AMC & Repeat Service",
    title: "Idle customer reactivation",
    problem: "Past customers forget 6-month AC servicing or annual maintenance renewals.",
    fix: "Scheduled WhatsApp check-ins revive warm buyers from your existing customer list.",
  },
];

export default function Testimonials() {
  return (
    <Section id="testimonials" className="bg-background">
      <SectionHeader
        badge="Workflow blueprints"
        title="Four lead leaks we fix first"
        subtitle="Documented problem-and-fix blueprints for Indian trade teams, shared honestly without invented client quotes"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {blueprints.map((item) => (
          <div key={item.title} className="surface-card rounded-xl p-6">
            <p className="text-xs font-mono text-primary mb-2">{item.tag}</p>
            <h3 className="text-base font-medium text-foreground mb-4">
              {item.title}
            </h3>
            <div className="space-y-2.5 text-sm">
              <p className="text-secondary leading-relaxed">
                <span className="text-muted">Problem: </span>
                {item.problem}
              </p>
              <p className="text-foreground leading-relaxed">
                <span className="text-positive">Fix: </span>
                {item.fix}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
