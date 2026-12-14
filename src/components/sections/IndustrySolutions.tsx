"use client";

import {
  Wind,
  Sun,
  Droplets,
  Home,
  Zap,
  Wrench,
  Sparkles,
  Building2,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";

const industries = [
  {
    icon: Wind,
    title: "AC & HVAC contractors",
    desc: "24/7 Hindi/English booking for AC repair, gas refilling, installation, and AMC renewals during peak heat",
  },
  {
    icon: Sun,
    title: "Solar panel installers",
    desc: "Qualify rooftop solar inquiries by kW load and subsidy eligibility before scheduling site surveys",
  },
  {
    icon: Droplets,
    title: "Plumbing & borewell",
    desc: "Instant missed-call WhatsApp response for urgent leaks, motor issues, and bathroom fitting jobs",
  },
  {
    icon: Home,
    title: "Roofing & waterproofing",
    desc: "Follow up on terrace waterproofing and civil repair quotations automatically until closed",
  },
  {
    icon: Zap,
    title: "Electrical & inverter dealers",
    desc: "Route inverter, battery, and commercial wiring calls straight to available technicians",
  },
  {
    icon: Wrench,
    title: "Modular kitchen & interiors",
    desc: "Collect budget, flat size, and floorplan details on WhatsApp prior to showroom visits",
  },
  {
    icon: Sparkles,
    title: "Pest control & cleaning",
    desc: "Automate 6-month repeat service reminders to bring past customers back without ad spend",
  },
  {
    icon: Building2,
    title: "Multi-city service teams",
    desc: "Centralized call handling and area-wise technician routing with clear owner reporting",
  },
];

export default function IndustrySolutions() {
  return (
    <Section id="solutions" className="bg-background">
      <SectionHeader
        badge="Trade niches"
        title="Built for Indian home services and local trades"
        subtitle="Workflows tailored to businesses where answering first wins the customer"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {industries.map((industry) => (
          <div
            key={industry.title}
            className="surface-card rounded-xl p-6 hover:border-border-light transition-colors duration-150"
          >
            <div className="w-8 h-8 rounded-lg bg-surface-raised border border-border flex items-center justify-center mb-4">
              <industry.icon className="w-4 h-4 text-secondary" strokeWidth={1.5} />
            </div>
            <h3 className="text-base font-medium text-foreground mb-2">
              {industry.title}
            </h3>
            <p className="text-sm text-secondary leading-relaxed">
              {industry.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
