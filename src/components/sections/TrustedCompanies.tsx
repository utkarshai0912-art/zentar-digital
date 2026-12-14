"use client";

import Section from "@/components/ui/Section";

const integrations = [
  "WhatsApp Business",
  "IndiaMART",
  "Justdial",
  "Google Business Profile",
  "Zoho CRM",
  "Google Calendar",
  "Razorpay",
  "Google Sheets",
];

export default function TrustedCompanies() {
  return (
    <Section className="py-12 md:py-14 bg-surface">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <p className="text-xs font-mono text-muted shrink-0">
          Works with tools you already use
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {integrations.map((name) => (
            <span
              key={name}
              className="text-sm font-medium text-secondary"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
