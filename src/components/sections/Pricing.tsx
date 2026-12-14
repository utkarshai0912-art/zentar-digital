"use client";

import { Check, ArrowRight } from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";
import Button from "@/components/ui/Button";

const plans = [
  {
    name: "Starter Growth",
    price: "₹14,999",
    period: "/month",
    setup: "₹9,999 one-time setup",
    desc: "For single-city contractors losing missed calls and WhatsApp inquiries",
    popular: false,
    features: [
      "Missed-call instant WhatsApp auto-reply",
      "WhatsApp AI lead qualifier (Hindi & English)",
      "Google Sheets or basic CRM sync",
      "Up to 1,500 WhatsApp conversations per month",
      "Automated Google review requests",
      "Live in 5 to 7 days",
    ],
  },
  {
    name: "Pro AI Receptionist",
    price: "₹29,999",
    period: "/month",
    setup: "₹14,999 one-time setup",
    desc: "Complete Hindi/English call answering and quote-recovery system for growing teams",
    popular: true,
    features: [
      "24/7 Hindi & English AI voice receptionist",
      "Missed-call WhatsApp reply and estimate follow-up",
      "IndiaMART, Justdial, and Meta lead sync",
      "Idle customer reactivation campaigns",
      "Owner weekly KPI and pipeline sheet",
      "Up to 5,000 conversations and priority support",
      "Live in 7 days",
    ],
  },
  {
    name: "Multi-City Scale",
    price: "₹54,999",
    period: "/month",
    setup: "Custom onboarding scope",
    desc: "For multi-branch service companies and regional franchises",
    popular: false,
    features: [
      "Multi-city and branch lead routing",
      "Custom voice AI plus outbound follow-up",
      "Zoho, HubSpot, or custom API integration",
      "Technician dispatch and job status alerts",
      "Dedicated account contact and SLA",
      "Weekly owner review reporting",
    ],
  },
];

export default function Pricing() {
  return (
    <Section id="pricing" className="bg-surface">
      <SectionHeader
        badge="Pricing (INR)"
        title="Transparent plans sized for local trade margins"
        subtitle="Two extra booked jobs cover your monthly plan. Start with a free 15-minute lead audit"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`surface-card rounded-2xl p-6 flex flex-col justify-between ${
              plan.popular ? "border-primary/50 bg-[#1f1c18]" : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-medium text-foreground">{plan.name}</h3>
                {plan.popular && (
                  <span className="text-xs font-mono text-primary">Recommended</span>
                )}
              </div>

              <p className="text-sm text-secondary mb-6">{plan.desc}</p>

              <div className="pb-6 mb-6 border-b border-border">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-medium font-mono tabular-nums text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted">{plan.period}</span>
                </div>
                <p className="text-xs font-mono text-muted mt-1.5">{plan.setup}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-secondary">
                    <Check className="w-4 h-4 text-muted mt-0.5 shrink-0" strokeWidth={1.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              variant={plan.popular ? "primary" : "secondary"}
              className="w-full"
              onClick={() => (window.location.href = "#contact")}
            >
              Start with {plan.name.split(" ")[0]}
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Button>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted mt-8">
        Ask about our 14-day idle-lead reactivation pilot before committing to a full rollout
      </p>
    </Section>
  );
}
