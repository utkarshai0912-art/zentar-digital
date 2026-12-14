"use client";

import { ArrowRight, MessageCircle, PhoneIncoming, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/business";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="pt-28 pb-20 md:pt-32 md:pb-24 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        {/* Left: Copy & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="lg:col-span-7 text-left"
        >
          <p className="text-xs font-mono text-muted mb-4">
            Hindi and English call automation · Etawah, Uttar Pradesh
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.03em] leading-[1.06] text-foreground">
            Answer every customer call and WhatsApp lead before your competitor does
          </h1>

          <p className="mt-6 text-lg text-secondary leading-[1.6] max-w-xl">
            Built for Indian AC, solar, plumbing, and waterproofing teams. Zentar Digital installs a 24/7 Hindi and English receptionist, instant missed-call WhatsApp replies, and automatic quote follow-ups in 7 days.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="lg"
              onClick={() => (window.location.href = "#contact")}
            >
              Book free audit
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Button>

            <a
              href={buildWhatsAppUrl("Namaste Zentar Digital, I want to automate calls and WhatsApp leads for my business.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-5 text-[15px] font-medium rounded-[10px] bg-surface-light text-foreground border border-border-light hover:bg-surface-lighter transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
            >
              <MessageCircle className="w-4 h-4 text-positive" strokeWidth={1.5} />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Right: Product Dispatch Preview (One bright moment) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="surface-card rounded-2xl p-4">
            <div className="flex items-center justify-between px-2 pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-positive" />
                <span className="text-xs font-mono text-secondary">Live dispatch log · IST</span>
              </div>
              <span className="text-xs font-mono text-muted tabular-nums">00:18</span>
            </div>

            <div className="mt-4 space-y-3">
              {/* Incoming Call */}
              <div className="surface-raised rounded-xl p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <PhoneIncoming className="w-4 h-4 text-primary" strokeWidth={1.5} />
                    <span className="text-sm font-medium text-foreground">Rajesh Sharma</span>
                  </div>
                  <span className="text-xs font-mono text-muted tabular-nums">+91 98XXX 41209</span>
                </div>
                <p className="mt-2 text-xs text-secondary">
                  Vijaynagar, Etawah · Split AC cooling issue
                </p>
              </div>

              {/* AI Hindi Reply */}
              <div className="rounded-xl p-4 bg-surface border border-border">
                <p className="text-xs font-mono text-muted mb-1.5">AI Receptionist (Hindi)</p>
                <p className="text-sm text-foreground leading-relaxed">
                  Namaste Rajesh ji, kal subah 10:00 AM ka technician visit available hai. Kya slot book kar doon?
                </p>
              </div>

              {/* WhatsApp Confirmation */}
              <div className="rounded-xl p-4 bg-[#17211b] border border-[#4cc38a]/25">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-positive" strokeWidth={1.5} />
                    <span className="text-sm font-medium text-foreground">Site visit booked</span>
                  </div>
                  <span className="text-xs font-mono text-positive tabular-nums">10:00 AM</span>
                </div>
                <p className="mt-1.5 text-xs text-secondary">
                  WhatsApp confirmation sent · Logged in owner sheet
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
