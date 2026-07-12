"use client";

import { cn } from "@/lib/utils";
import { Mail, Phone, MapPin, ArrowRight, Globe, MessageCircle, Code2, Play, Camera } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

const services = [
  "AI Automation", "AI Voice Agents", "AI Chatbots", "CRM Automation",
  "Web Development", "Mobile Apps", "Cloud Solutions", "AI Consulting"
];

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Portfolio", href: "#" },
  { label: "Pricing", href: "#pricing" },
  { label: "About Us", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Globe, href: "#", label: "LinkedIn" },
  { icon: MessageCircle, href: "#", label: "Twitter" },
  { icon: Play, href: "#", label: "YouTube" },
  { icon: Camera, href: "#", label: "Instagram" },
  { icon: Code2, href: "#", label: "GitHub" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    setEmail("");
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
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-surface-light border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-2.5 bg-surface-light border border-border rounded-xl text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button
                type="submit"
                className="p-2.5 bg-primary hover:bg-primary-dark rounded-xl text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} ZENTAR DIGITAL. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-muted hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
