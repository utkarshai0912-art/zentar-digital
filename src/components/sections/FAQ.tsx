"use client";

import Section, { SectionHeader } from "@/components/ui/Section";
import Accordion from "@/components/ui/Accordion";

const faqItems = [
  {
    title: "Does the AI speak natural Hindi and Hinglish",
    content:
      "Yes. Our voice and WhatsApp agents understand and reply in Hindi, Hinglish, and English so local callers feel comfortable from the first second.",
  },
  {
    title: "How fast can Zentar Digital go live",
    content:
      "Starter WhatsApp and missed-call workflows launch in 5 to 7 days. Full Pro AI voice plus IndiaMART and Justdial integration typically goes live in 7 to 10 days.",
  },
  {
    title: "Can it connect with IndiaMART, Justdial, and WhatsApp",
    content:
      "Yes. Whenever a lead arrives from Google, Justdial, IndiaMART, Meta Ads, or a missed phone call, the system replies on WhatsApp within seconds and logs the details in your sheet or CRM.",
  },
  {
    title: "How do you reactivate idle or old unpaid quotes",
    content:
      "We import your past 3 to 12 months of unclosed inquiries and send polite, scheduled Hindi or English WhatsApp check-ins to revive warm buyers before you spend more on ads.",
  },
  {
    title: "Do my technicians or office staff need technical skills",
    content:
      "No. Your team continues using WhatsApp and a simple mobile sheet. We handle all setup, prompts, integrations, and ongoing maintenance.",
  },
  {
    title: "What happens if a customer wants to talk to a human",
    content:
      "Urgent or complex calls transfer directly to your mobile number, or your team receives an instant WhatsApp alert with the customer summary.",
  },
  {
    title: "Is my customer data safe and private",
    content:
      "Yes. Customer phone numbers, call logs, and quotation records belong strictly to your business and are never shared with third parties.",
  },
];

export default function FAQ() {
  return (
    <Section id="faq" className="bg-background">
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <SectionHeader
            badge="FAQ"
            title="Common questions before getting started"
            subtitle="Straight answers about Hindi voice quality, setup timeline, pricing, and data privacy"
          />
        </div>

        <div className="lg:col-span-7">
          <Accordion items={faqItems} />
        </div>
      </div>
    </Section>
  );
}
