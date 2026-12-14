"use client";

import Section, { SectionHeader } from "@/components/ui/Section";

const reasons = [
  {
    title: "Built for Hindi & Hinglish",
    desc: "Natural voice and WhatsApp replies tailored to how Indian homeowners actually talk, not stiff translated scripts.",
  },
  {
    title: "Done-for-you in 7 days",
    desc: "We write the scripts, wire WhatsApp and IndiaMART/Justdial, and test 10 real scenarios before going live.",
  },
  {
    title: "Works with your current staff",
    desc: "Urgent calls transfer straight to your technician or office number while routine bookings log automatically.",
  },
  {
    title: "No new software to learn",
    desc: "Your team keeps using WhatsApp and a clean Google Sheet or Zoho CRM view on mobile.",
  },
  {
    title: "Private client data",
    desc: "Customer phone numbers, call notes, and quotes stay inside your own account and are never shared.",
  },
  {
    title: "Transparent INR pricing",
    desc: "Clear setup and monthly retainers with zero hidden per-seat surprises or long-term lock-in contracts.",
  },
];

export default function WhyChooseUs() {
  return (
    <Section id="why-us" className="bg-surface">
      <SectionHeader
        badge="Why Zentar Digital"
        title="Practical automation without agency fluff"
        subtitle="Designed around local Indian contractors rather than Silicon Valley SaaS templates"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reasons.map((reason) => (
          <div key={reason.title} className="surface-card rounded-xl p-6">
            <h3 className="text-base font-medium text-foreground mb-2">
              {reason.title}
            </h3>
            <p className="text-sm text-secondary leading-relaxed">
              {reason.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
