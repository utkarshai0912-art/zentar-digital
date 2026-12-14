"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Mail, Phone, MapPin, Calendar, Send, Globe,
  MessageSquare, Play, Camera, MessageCircle, ArrowRight, Check, Loader2,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";

const contactInfo = [
  { icon: Phone, label: "Phone", value: BUSINESS.phoneDisplay, href: BUSINESS.phoneHref },
  { icon: Mail, label: "Email", value: BUSINESS.email, href: BUSINESS.emailHref },
  { icon: MapPin, label: "Office", value: BUSINESS.address },
  { icon: Calendar, label: "Hours", value: BUSINESS.hours },
];

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -10, y: x * 10 });
    setGlow({ x: (x + 0.5) * 100, y: (y + 0.5) * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlow({ x: 50, y: 50 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group"
    >
      {/* Background glow on hover */}
      <div
        className="absolute -inset-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(99,102,241,0.15), transparent 70%)`,
        }}
      />
      <motion.div
        className="relative"
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{ transformStyle: "preserve-3d", perspective: "600px" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function InputWrapper({
  id,
  label,
  children,
  focused,
  hasValue,
  onFocus,
  onBlur,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  focused: boolean;
  hasValue: boolean;
  onFocus: () => void;
  onBlur: () => void;
}) {
  return (
    <div className="relative" onFocus={onFocus} onBlur={onBlur}>
      {children}
      <label
        htmlFor={id}
        className={`absolute left-4 pointer-events-none transition-all duration-200 select-none ${
          focused || hasValue
            ? "top-1.5 text-[10px] text-primary"
            : "top-1/2 -translate-y-1/2 text-sm text-muted"
        }`}
      >
        {label}
      </label>
      {/* Animated gradient bottom border */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-cyan rounded-full origin-left pointer-events-none"
      />
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");

    const waSummary = `Hello ZENTAR DIGITAL!\nName: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || "N/A"}\nMessage: ${formData.message}`;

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
      setFormData({ name: "", email: "", company: "", message: "" });
      setTimeout(() => setSuccess(false), 6000);
    } catch (err: unknown) {
      setSending(false);
      setError(err instanceof Error ? err.message : "Failed to send message. Please try again.");
    }
  };

  const charCount = formData.message.length;
  const maxChars = 500;

  return (
    <Section id="contact" className="bg-surface/50">
      {/* Subtle animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, -20, 0], y: [0, -50, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -40, 20, 0], y: [0, 50, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-accent/5 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 30, -40, 0], y: [0, -30, 40, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-cyan/5 blur-3xl"
        />
      </div>

      <SectionHeader
        badge="Contact Us"
        title="Let's Transform Your Business"
        subtitle="Ready to harness the power of AI? Get in touch for a free consultation and discover how ZENTAR DIGITAL can revolutionize your operations."
      />

      <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto relative z-10">
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-6">
          {contactInfo.map((info, i) => (
            <motion.div
              key={info.label}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
            >
              <TiltCard>
                <div className="glass rounded-xl p-5 hover:glass-hover transition-all duration-300 group cursor-default">
                  <div className="flex items-center gap-4">
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300"
                    >
                      <info.icon className="w-5 h-5 text-primary" />
                    </motion.div>
                    <div>
                      <p className="text-xs text-muted">{info.label}</p>
                      {info.href ? (
                        <a href={info.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.48 }}
          >
            <motion.a
              href={BUSINESS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="relative block group cursor-pointer"
            >
              {/* Pulse glow ring */}
              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.08, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-3 rounded-xl bg-green-500/20 blur-xl"
              />
              <div className="relative flex items-center gap-3 px-5 py-4 rounded-xl bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 transition-all duration-300">
                <motion.div
                  animate={{ rotate: [0, -8, 8, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <MessageCircle className="w-6 h-6 text-green-500" />
                </motion.div>
                <div>
                  <p className="text-sm font-medium text-foreground">Chat on WhatsApp</p>
                  <p className="text-xs text-muted">Quick response within minutes</p>
                </div>
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="ml-auto"
                >
                  <ArrowRight className="w-5 h-5 text-green-500" />
                </motion.div>
              </div>
            </motion.a>
          </motion.div>

          {/* Direct Contact Shortcuts */}
          <div className="flex gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="flex-1 py-2.5 px-4 rounded-lg bg-surface-light border border-border text-xs font-medium text-center text-muted hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-colors duration-200"
            >
              Call Now
            </a>
            <a
              href={BUSINESS.emailHref}
              className="flex-1 py-2.5 px-4 rounded-lg bg-surface-light border border-border text-xs font-medium text-center text-muted hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-colors duration-200"
            >
              Email Team
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3 glass rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6">Send us a message</h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <InputWrapper
                id="name"
                label="Full Name"
                focused={focusedField === "name"}
                hasValue={formData.name.length > 0}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField(null)}
              >
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 pt-5 pb-2 bg-surface-light border border-border rounded-xl text-sm text-foreground placeholder:text-transparent focus:outline-none focus:border-primary/50 transition-colors"
                  placeholder="John Doe"
                />
              </InputWrapper>
              <InputWrapper
                id="email"
                label="Email Address"
                focused={focusedField === "email"}
                hasValue={formData.email.length > 0}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
              >
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 pt-5 pb-2 bg-surface-light border border-border rounded-xl text-sm text-foreground placeholder:text-transparent focus:outline-none focus:border-primary/50 transition-colors"
                  placeholder="john@company.com"
                />
              </InputWrapper>
            </div>

            <InputWrapper
              id="company"
              label="Company Name"
              focused={focusedField === "company"}
              hasValue={formData.company.length > 0}
              onFocus={() => setFocusedField("company")}
              onBlur={() => setFocusedField(null)}
            >
              <input
                id="company"
                name="company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 pt-5 pb-2 bg-surface-light border border-border rounded-xl text-sm text-foreground placeholder:text-transparent focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="Your Company Ltd."
              />
            </InputWrapper>

            <InputWrapper
              id="message"
              label="Message"
              focused={focusedField === "message"}
              hasValue={formData.message.length > 0}
              onFocus={() => setFocusedField("message")}
              onBlur={() => setFocusedField(null)}
            >
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                maxLength={maxChars}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 pt-5 pb-2 bg-surface-light border border-border rounded-xl text-sm text-foreground placeholder:text-transparent focus:outline-none focus:border-primary/50 transition-colors resize-none"
                placeholder="Tell us about your project and how we can help..."
              />
            </InputWrapper>

            {/* Character counter */}
            <div className="flex justify-end -mt-2">
              <motion.span
                animate={{
                  opacity: formData.message.length > 0 || focusedField === "message" ? 1 : 0,
                  y: formData.message.length > 0 || focusedField === "message" ? 0 : 4,
                }}
                className={`text-xs ${
                  charCount > maxChars ? "text-red-400" : "text-muted"
                }`}
              >
                {charCount}/{maxChars}
              </motion.span>
            </div>

            {/* Error message */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-400 text-center"
              >
                {error}
              </motion.p>
            )}

            {/* Submit button with enhanced loading and success animations */}
            <motion.button
              type="submit"
              disabled={sending || success}
              whileHover={{ scale: sending || success ? 1 : 1.02 }}
              whileTap={{ scale: sending || success ? 1 : 0.98 }}
              className="w-full inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-primary via-accent to-cyan text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 px-6 py-3 text-base rounded-xl relative overflow-hidden"
            >
              {success ? (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-2"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                  Sent Successfully!
                </motion.span>
              ) : sending ? (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Loader2 className="w-4 h-4" />
                  </motion.div>
                  Sending...
                </motion.span>
              ) : (
                <motion.span
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </motion.span>
              )}
            </motion.button>

            {whatsappFallbackUrl && (
              <p className="text-xs text-center text-muted">
                Want an instant reply?{" "}
                <a
                  href={whatsappFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 underline hover:text-green-300"
                >
                  Send your message on WhatsApp →
                </a>
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
