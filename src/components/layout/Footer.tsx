"use client";

import { Mail, Phone, MapPin, ArrowRight, MessageCircle, Check } from "lucide-react";
import { useState } from "react";
import { BUSINESS } from "@/lib/business";

const services = [
  "Hindi AI voice receptionist",
  "Missed-call WhatsApp reply",
  "Old-quote reactivation",
  "IndiaMART & Justdial sync",
  "CRM & quotation pipeline",
  "Google review automation",
];

const quickLinks = [
  { label: "Core systems", href: "#services" },
  { label: "Trade niches", href: "#solutions" },
  { label: "Voice demo", href: "#voice-demo" },
  { label: "Blueprints", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, type: "newsletter" }),
      });
    } catch {
      // keep UI responsive
    }
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-border">
          <div className="lg:col-span-4">
            <a href="#" className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-foreground mb-4">
              <span className="inline-block w-2 h-2 rounded-full bg-primary" />
              <span>Zentar Digital</span>
            </a>
            <p className="text-secondary text-sm leading-relaxed max-w-sm">
              Hindi and English call answering, missed-call WhatsApp replies, and quote follow-up automation for Indian home service businesses.
            </p>
            <div className="space-y-2 mt-5 text-xs text-secondary">
              <a href={BUSINESS.phoneHref} className="flex items-center gap-2 hover:text-foreground transition-colors duration-150">
                <Phone className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
                <span className="font-mono tabular-nums">{BUSINESS.phoneDisplay}</span>
              </a>
              <a href={BUSINESS.emailHref} className="flex items-center gap-2 hover:text-foreground transition-colors duration-150">
                <Mail className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
                <span>{BUSINESS.email}</span>
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
                <span>{BUSINESS.address}</span>
              </p>
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-3 py-2 rounded-lg bg-[#17211b] border border-[#4cc38a]/25 text-positive hover:border-[#4cc38a]/45 transition-colors duration-150"
              >
                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono text-muted mb-4">Systems</h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-secondary hover:text-foreground transition-colors duration-150">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono text-muted mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-secondary hover:text-foreground transition-colors duration-150">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono text-muted mb-4">Playbook updates</h3>
            <p className="text-sm text-secondary mb-4">
              Monthly WhatsApp and call-automation tips for local contractors
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                name="newsletter_email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="flex-1 h-10 px-3.5 bg-surface-raised border border-border rounded-lg text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-border-light"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-10 h-10 bg-foreground text-background hover:bg-[#e4ddd0] rounded-lg flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0"
              >
                {subscribed ? (
                  <Check className="w-4 h-4" strokeWidth={1.5} />
                ) : (
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                )}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-positive mt-2">Subscribed</p>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Zentar Digital · {BUSINESS.address}
          </p>
          <p className="text-xs text-muted">
            Built with unslop discipline (CC BY 4.0 credit: @heydamir)
          </p>
        </div>
      </div>
    </footer>
  );
}
