"use client";

import { cn } from "@/lib/utils";
import { Mail, Phone, MapPin, ArrowRight, MessageCircle, Check } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/lib/business";

const services = [
  "AI Automation", "AI Voice Agents", "AI Chatbots", "CRM Automation",
  "Web Development", "Mobile Apps", "Cloud Solutions", "AI Consulting"
];

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Showcase", href: "#showcase" },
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
    <footer className="relative bg-surface border-t border-border overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-accent/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 pt-20 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-border">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#" className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.png"
                alt="ZENTAR DIGITAL"
                width={140}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </a>
            <p className="text-muted text-sm leading-relaxed max-w-sm">
              Empowering businesses with cutting-edge AI automation and digital transformation solutions.
              We build intelligent systems that drive growth, efficiency, and innovation.
            </p>
            <div className="space-y-2 mt-5 text-xs text-muted">
              <a href={BUSINESS.phoneHref} className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-3.5 h-3.5 text-primary" />
                {BUSINESS.phoneDisplay}
              </a>
              <a href={BUSINESS.emailHref} className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-3.5 h-3.5 text-primary" />
                {BUSINESS.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {BUSINESS.address}
              </p>
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-muted hover:text-primary transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-5">
              Stay Updated
            </h3>
            <p className="text-sm text-muted mb-4">
              Get the latest AI insights and updates delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                name="newsletter_email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-2.5 bg-surface-light border border-border rounded-xl text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="p-2.5 bg-primary hover:bg-primary-dark rounded-xl text-white transition-colors cursor-pointer"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-green-400 mt-2">Subscribed successfully!</p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} ZENTAR DIGITAL. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#faq" className="text-xs text-muted hover:text-primary transition-colors">
              FAQ
            </a>
            <a href={BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-muted hover:text-primary transition-colors">
              WhatsApp
            </a>
            <a href="#contact" className="text-xs text-muted hover:text-primary transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
