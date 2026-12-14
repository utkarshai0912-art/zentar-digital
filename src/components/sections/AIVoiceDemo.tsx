"use client";

import { useState } from "react";
import { Phone, MessageSquare, Clock, Globe, Calendar, CheckCircle2 } from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";

const scenarios = [
  {
    id: "ac",
    label: "AC repair call",
    caller: "Rajesh Sharma",
    city: "Vijaynagar, Etawah",
    duration: "01:42",
    lines: [
      { speaker: "AI", text: "Namaste, Zentar Demo AC Services se bol rahi hoon. Aapko AC servicing ya repair book karna hai?" },
      { speaker: "Caller", text: "Haan ji, split AC thanda nahi kar raha. Kal subah technician aa sakta hai kya?" },
      { speaker: "AI", text: "Bilkul sir. Vijaynagar me kal 10:00 AM aur 12:30 PM ka slot khali hai. Kaun sa time rakhoon?" },
      { speaker: "Caller", text: "10:00 AM theek rahega." },
      { speaker: "AI", text: "Confirm ho gaya Rajesh ji. Aapke WhatsApp par visit confirmation aur technician alert bhej diya gaya hai." },
    ],
  },
  {
    id: "solar",
    label: "Solar inquiry",
    caller: "Amit Verma",
    city: "Civil Lines, Kanpur",
    duration: "02:05",
    lines: [
      { speaker: "AI", text: "Namaste, Solar Solutions desk par aapka swagat hai. Aap ghar ke liye 3kW ya 5kW rooftop system dekh rahe hain?" },
      { speaker: "Caller", text: "3kW chahiye, subsidy wala. Site inspection kab ho sakta hai?" },
      { speaker: "AI", text: "PM Surya Ghar subsidy eligibility check ke saath hamare engineer kal 4:00 PM visit kar sakte hain. Book kar doon?" },
      { speaker: "Caller", text: "Haan, 4 baje bhej dijiye." },
      { speaker: "AI", text: "Slot lock ho gaya hai Amit ji. WhatsApp par electricity bill upload karne ka link bhej diya hai." },
    ],
  },
];

export default function AIVoiceDemo() {
  const [activeId, setActiveId] = useState<"ac" | "solar">("ac");
  const scenario = scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  return (
    <Section id="voice-demo" className="bg-background">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeader
          badge="Hindi & Hinglish voice demo"
          title="Hear how calls turn into booked slots"
          subtitle="Switch between real local trade scripts to see how the receptionist qualifies and confirms visits"
        />
        <div className="inline-flex p-1 rounded-xl bg-surface border border-border self-start md:mb-12">
          {scenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id as "ac" | "solar")}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                activeId === item.id
                  ? "bg-surface-lighter text-foreground border border-border-light"
                  : "text-muted hover:text-foreground border border-transparent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Call Metadata & Metrics */}
        <div className="lg:col-span-4 space-y-4">
          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-positive" />
                <span className="text-xs font-mono text-secondary">Call completed</span>
              </div>
              <span className="text-xs font-mono text-muted tabular-nums">{scenario.duration}</span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-raised border border-border flex items-center justify-center">
                <Phone className="w-4 h-4 text-primary" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{scenario.caller}</p>
                <p className="text-xs text-secondary">{scenario.city}</p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-border flex items-center gap-2 text-xs text-positive">
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
              <span>WhatsApp slot confirmation delivered</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="surface-card rounded-xl p-4">
              <div className="flex items-center gap-2 text-muted mb-2">
                <Clock className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-xs">Avg booking</span>
              </div>
              <p className="text-xl font-medium font-mono tabular-nums text-foreground">&lt; 2 min</p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <div className="flex items-center gap-2 text-muted mb-2">
                <Globe className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-xs">Languages</span>
              </div>
              <p className="text-xl font-medium font-mono text-foreground">HI / EN</p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <div className="flex items-center gap-2 text-muted mb-2">
                <Calendar className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-xs">Calendar</span>
              </div>
              <p className="text-xl font-medium font-mono text-foreground">Instant</p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <div className="flex items-center gap-2 text-muted mb-2">
                <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-xs">Availability</span>
              </div>
              <p className="text-xl font-medium font-mono tabular-nums text-foreground">24/7</p>
            </div>
          </div>
        </div>

        {/* Live Transcript */}
        <div className="lg:col-span-8 surface-card rounded-2xl p-6">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
            <p className="text-sm font-medium text-foreground">Call transcript (Hinglish)</p>
            <span className="text-xs font-mono text-muted">Sample script</span>
          </div>

          <div className="space-y-3">
            {scenario.lines.map((line, i) => (
              <div
                key={i}
                className={`rounded-xl p-4 border ${
                  line.speaker === "AI"
                    ? "bg-surface border-border"
                    : "bg-surface-raised border-border-light"
                }`}
              >
                <p className="text-xs font-mono text-muted mb-1">
                  {line.speaker === "AI" ? "Zentar AI Receptionist" : scenario.caller}
                </p>
                <p className="text-sm text-foreground leading-relaxed">{line.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
