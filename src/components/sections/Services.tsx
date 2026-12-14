"use client";

import {
  Phone,
  MessageCircle,
  CalendarCheck,
  Database,
  RefreshCw,
  Star,
  LayoutDashboard,
  Globe,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";

const services = [
  {
    icon: Phone,
    title: "Hindi & English AI receptionist",
    desc: "Answers calls 24/7 in natural Hindi, Hinglish, or English and books technician visits while your team is on site.",
  },
  {
    icon: MessageCircle,
    title: "Missed-call WhatsApp reply",
    desc: "Sends a WhatsApp message within seconds of every missed call so callers never move on to another contractor.",
  },
  {
    icon: RefreshCw,
    title: "Old-quote reactivation",
    desc: "Follows up with past estimates and silent leads over WhatsApp to turn old inquiries into booked jobs.",
  },
  {
    icon: CalendarCheck,
    title: "IndiaMART & Justdial sync",
    desc: "Picks up marketplace and Meta ad leads immediately, checks city and job type, and books inspection slots.",
  },
  {
    icon: Database,
    title: "CRM & quotation pipeline",
    desc: "Tracks every lead from incoming inquiry to site visit, quotation sent, follow-up reminder, and payment.",
  },
  {
    icon: Star,
    title: "Google review automation",
    desc: "Sends a polite WhatsApp review link after job completion so your business ranks higher on Google Maps.",
  },
  {
    icon: LayoutDashboard,
    title: "Owner mobile KPI sheet",
    desc: "Shows daily calls answered, pending quotes, booked visits, and technician schedules in one clear view.",
  },
  {
    icon: Globe,
    title: "Local city landing pages",
    desc: "Fast pages built around your trade and city with click-to-call and WhatsApp buttons that convert local traffic.",
  },
];

export default function Services() {
  return (
    <Section id="services" className="bg-background">
      <SectionHeader
        badge="Core systems"
        title="Eight workflows built to book more local jobs"
        subtitle="Focused automation for Indian home service contractors with zero bloated software to manage"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((service) => (
          <div
            key={service.title}
            className="surface-card rounded-xl p-6 hover:border-border-light transition-colors duration-150"
          >
            <div className="w-8 h-8 rounded-lg bg-surface-raised border border-border flex items-center justify-center mb-4">
              <service.icon className="w-4 h-4 text-secondary" strokeWidth={1.5} />
            </div>
            <h3 className="text-base font-medium text-foreground mb-2">
              {service.title}
            </h3>
            <p className="text-sm text-secondary leading-relaxed">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
