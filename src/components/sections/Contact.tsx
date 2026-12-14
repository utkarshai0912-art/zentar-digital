"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Send,
  MessageCircle,
  ArrowRight,
  Check,
  Loader2,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";

const contactInfo = [
  { icon: Phone, label: "Phone", value: BUSINESS.phoneDisplay, href: BUSINESS.phoneHref },
  { icon: Mail, label: "Email", value: BUSINESS.email, href: BUSINESS.emailHref },
  { icon: MapPin, label: "Office", value: BUSINESS.address },
  { icon: Calendar, label: "Hours", value: BUSINESS.hours },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");

    const waSummary = `Namaste ZENTAR DIGITAL\nName: ${formData.name}\nPhone: ${formData.phone || "N/A"}\nBusiness: ${formData.company || "N/A"}\nEmail: ${formData.email}\nNeed: ${formData.message}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setSending(false);
      setSuccess(true);
      setWhatsappFallbackUrl(buildWhatsAppUrl(waSummary));
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
      setTimeout(() => setSuccess(false), 6000);
    } catch (err: unknown) {
      setSending(false);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to send message. Please message us on WhatsApp.",
      );
    }
  };

  const maxChars = 500;

  return (
    <Section id="contact" className="bg-surface">
      <SectionHeader
        badge="Contact"
        title="Book your 15-minute lead audit"
        subtitle="Talk directly with our team in Hindi or English to find how many missed calls and pending quotes you can recover"
      />

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Direct Contact */}
        <div className="lg:col-span-5 space-y-3">
          {contactInfo.map((info) => (
            <div key={info.label} className="surface-card rounded-xl p-4 flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-surface-raised border border-border flex items-center justify-center shrink-0">
                <info.icon className="w-4 h-4 text-secondary" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted">{info.label}</p>
                {info.href ? (
                  <a
                    href={info.href}
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-150"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-foreground">{info.value}</p>
                )}
              </div>
            </div>
          ))}

          <a
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl p-4 bg-[#17211b] border border-[#4cc38a]/25 hover:border-[#4cc38a]/45 transition-colors duration-150"
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-positive shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium text-foreground">Chat on WhatsApp</p>
                <p className="text-xs text-secondary">Quick response during IST hours</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-positive shrink-0" strokeWidth={1.5} />
          </a>
        </div>

        {/* Right: Form */}
        <div className="lg:col-span-7 surface-card rounded-2xl p-6 md:p-8">
          <h3 className="text-lg font-medium text-foreground mb-6">Send an inquiry</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs text-secondary mb-1.5">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Rajesh Sharma"
                  className="w-full h-11 px-3.5 bg-surface-raised border border-border rounded-[10px] text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-border-light focus:ring-2 focus:ring-primary/40"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs text-secondary mb-1.5">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="rajesh@sharmaac.in"
                  className="w-full h-11 px-3.5 bg-surface-raised border border-border rounded-[10px] text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-border-light focus:ring-2 focus:ring-primary/40"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-xs text-secondary mb-1.5">
                  WhatsApp or phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full h-11 px-3.5 bg-surface-raised border border-border rounded-[10px] text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-border-light focus:ring-2 focus:ring-primary/40"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-xs text-secondary mb-1.5">
                  Business or trade name
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Sharma AC & Solar Services"
                  className="w-full h-11 px-3.5 bg-surface-raised border border-border rounded-[10px] text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-border-light focus:ring-2 focus:ring-primary/40"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="message" className="block text-xs text-secondary">
                  Message (Hindi or English)
                </label>
                <span className="text-xs font-mono tabular-nums text-muted">
                  {formData.message.length}/{maxChars}
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                maxLength={maxChars}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="City, trade, and approximate monthly calls or leads"
                className="w-full p-3.5 bg-surface-raised border border-border rounded-[10px] text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-border-light focus:ring-2 focus:ring-primary/40 resize-none"
              />
            </div>

            {error && <p className="text-xs text-negative">{error}</p>}

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={sending || success}
            >
              {success ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={1.5} />
                  Request received
                </>
              ) : sending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                  Sending
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                  Request free lead audit
                </>
              )}
            </Button>

            {whatsappFallbackUrl && (
              <p className="text-xs text-secondary text-center">
                Need a faster reply?{" "}
                <a
                  href={whatsappFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-positive underline hover:text-foreground"
                >
                  Send these details directly on WhatsApp
                </a>
              </p>
            )}
          </form>
        </div>
      </div>
    </Section>
  );
}
