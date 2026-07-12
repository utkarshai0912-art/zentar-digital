"use client";

import { motion } from "framer-motion";
import {
  Phone, Mic, Volume2, Globe, Clock, MessageSquare, Calendar, BarChart3,
  Bot, User,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";
import { useEffect, useState, useRef } from "react";

const languages = [
  { code: "EN", name: "English" },
  { code: "ES", name: "Spanish" },
  { code: "FR", name: "French" },
  { code: "DE", name: "German" },
  { code: "AR", name: "Arabic" },
  { code: "ZH", name: "Mandarin" },
  { code: "PT", name: "Portuguese" },
  { code: "JA", name: "Japanese" },
];

const transcriptLines = [
  { speaker: "AI", text: "Hello! Thank you for calling ZENTAR DIGITAL. How can I assist you today?", delay: 0 },
  { speaker: "Client", text: "Hi, I'd like to schedule a consultation about AI automation for my business.", delay: 1.5 },
  { speaker: "AI", text: "I'd be happy to help! I can see you're interested in AI automation. Let me check available slots.", delay: 3 },
  { speaker: "AI", text: "We have openings this Wednesday at 2 PM or Friday at 10 AM. Which works best for you?", delay: 4.5 },
  { speaker: "Client", text: "Wednesday at 2 PM sounds perfect.", delay: 6 },
  { speaker: "AI", text: "Excellent! I've booked your consultation for Wednesday at 2 PM. You'll receive a confirmation email with the meeting link. Is there anything else I can help with?", delay: 7.5 },
];

function WaveformBar({ active }: { active: boolean }) {
  const height = useRef(Math.random() * 60 + 10);
  return (
    <motion.div
      className="w-1 bg-primary rounded-full"
      animate={active ? {
        height: [height.current, height.current * 0.3, height.current * 1.2, height.current * 0.5, height.current],
        opacity: [0.8, 0.4, 1, 0.6, 0.8],
      } : { height: 4, opacity: 0.2 }}
      transition={active ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" } : {}}
      style={{ height: active ? height.current : 4 }}
    />
  );
}

function AnimatedCounter({ value }: { value: string }) {
  const match = value.match(/^([\d.]+)(.*)/);
  if (!match) return <>{value}</>;

  const target = parseFloat(match[1]);
  const suffix = match[2];
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
    if (target <= 0) return;

    const duration = 1500;
    const steps = Math.min(target, 50);
    const increment = target / steps;
    const intervalMs = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [target]);

  const display = Number.isInteger(target) ? Math.floor(count) : count.toFixed(1);
  return <>{display}{suffix}</>;
}

export default function AIVoiceDemo() {
  const [isActive, setIsActive] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsActive(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setCallDuration((d) => d + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;
    const timers = transcriptLines.map((line, i) =>
      setTimeout(() => setVisibleLines(i + 1), line.delay * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, [isActive]);

  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <Section id="voice-demo" className="bg-surface/50">
      <SectionHeader
        badge="AI Voice Agent Demo"
        title="Experience Our AI Voice Technology"
        subtitle="Watch how our AI voice agent handles calls naturally, books appointments, and provides exceptional customer service in multiple languages."
      />

      <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Phone Interface */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative flex items-center justify-center"
        >
          {/* Pulsing rings around phone frame */}
          {isActive && (
            <>
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-[3rem] border-2 border-primary/30"
                  initial={{ width: 288, height: 520, opacity: 0.5 }}
                  animate={{
                    width: [288, 400 + i * 60],
                    height: [520, 630 + i * 60],
                    opacity: [0.4, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.7,
                    ease: "easeOut",
                  }}
                  style={{ borderRadius: "3rem" }}
                />
              ))}
            </>
          )}

          {/* Radiating sound wave rings */}
          {isActive && (
            <div className="absolute pointer-events-none">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={`wave-${i}`}
                  className="absolute rounded-full border border-primary/20"
                  style={{
                    width: 320,
                    height: 320,
                    left: -80,
                    top: 100,
                  }}
                  initial={{ scale: 0.4, opacity: 0.3 }}
                  animate={{
                    scale: [0.4, 1.8],
                    opacity: [0.3, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.8,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
          )}

          {/* Phone Frame */}
          <div className="relative mx-auto w-72 h-[520px] rounded-[3rem] border-4 border-surface-lighter bg-surface shadow-2xl shadow-primary/5 overflow-hidden z-10">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-surface-lighter rounded-b-2xl z-10" />

            {/* Screen */}
            <div className="absolute inset-2 rounded-[2.5rem] bg-gradient-to-b from-background to-surface overflow-hidden">
              {/* Status Bar */}
              <div className="pt-10 px-6 pb-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-muted'}`} />
                  <span className="text-xs text-muted font-mono">AI Voice Agent</span>
                </div>
                <span className="text-[10px] text-muted/60">Active Call</span>
              </div>

              {/* Waveform */}
              <div className="flex items-center justify-center gap-0.5 h-20 px-6">
                {Array.from({ length: 40 }).map((_, i) => (
                  <WaveformBar key={i} active={isActive} />
                ))}
              </div>

              {/* Call Info */}
              <div className="px-6 py-2 text-center">
                <p className="text-lg font-semibold text-foreground">Sarah Johnson</p>
                <p className="text-xs text-muted">+1 (555) 123-4567</p>
              </div>

              {/* Call Duration - animated counter */}
              <div className="px-6 py-2 text-center">
                <motion.span
                  className="text-xs text-muted font-mono"
                  key={callDuration}
                  initial={{ opacity: 0.5, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {formatDuration(callDuration)}
                </motion.span>
              </div>

              {/* Call Actions - with hover scale + glow */}
              <div className="flex justify-center gap-6 mt-4">
                <motion.button
                  className="w-12 h-12 rounded-full bg-surface-light border border-border flex items-center justify-center text-muted cursor-pointer"
                  whileHover={{ scale: 1.15, boxShadow: "0 0 20px rgba(99, 102, 241, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Mic className="w-5 h-5" />
                </motion.button>
                <motion.button
                  className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white shadow-lg shadow-red-500/30 cursor-pointer"
                  whileHover={{ scale: 1.15, boxShadow: "0 0 25px rgba(239, 68, 68, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone className="w-5 h-5 rotate-135" />
                </motion.button>
                <motion.button
                  className="w-12 h-12 rounded-full bg-surface-light border border-border flex items-center justify-center text-muted cursor-pointer"
                  whileHover={{ scale: 1.15, boxShadow: "0 0 20px rgba(99, 102, 241, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Volume2 className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Multilingual Badges - staggered fade-in with bounce */}
              <div className="absolute bottom-4 left-0 right-0 px-4">
                <motion.div
                  className="flex flex-wrap justify-center gap-1.5"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.08 } },
                  }}
                >
                  {languages.slice(0, 5).map((lang) => (
                    <motion.span
                      key={lang.code}
                      variants={{
                        hidden: { opacity: 0, y: 10, scale: 0.8 },
                        visible: { opacity: 1, y: 0, scale: 1 },
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[10px] text-primary font-medium"
                    >
                      {lang.code}
                    </motion.span>
                  ))}
                  <motion.span
                    variants={{
                      hidden: { opacity: 0, y: 10, scale: 0.8 },
                      visible: { opacity: 1, y: 0, scale: 1 },
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[10px] text-primary font-medium"
                  >
                    +3
                  </motion.span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Transcription & Analytics */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          {/* Transcription */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Live Transcription</h3>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {transcriptLines.slice(0, visibleLines).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 ${line.speaker === "AI" ? "" : "flex-row-reverse"}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    line.speaker === "AI" ? "bg-primary/20" : "bg-accent/20"
                  }`}>
                    {line.speaker === "AI" ? (
                      <Bot className="w-3 h-3 text-primary" />
                    ) : (
                      <User className="w-3 h-3 text-accent" />
                    )}
                  </div>
                  <div className={`flex-1 px-3 py-2 rounded-xl text-xs leading-relaxed ${
                    line.speaker === "AI"
                      ? "bg-primary/10 border border-primary/20 text-foreground"
                      : "bg-accent/10 border border-accent/20 text-foreground"
                  }`}>
                    {line.text}
                    {/* Typing cursor effect on latest visible line */}
                    {i === visibleLines - 1 && visibleLines < transcriptLines.length && (
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                        className="inline-block w-[2px] h-[14px] bg-primary ml-0.5 align-text-bottom"
                      />
                    )}
                  </div>
                </motion.div>
              ))}
              {visibleLines < transcriptLines.length && (
                <div className="flex items-center gap-1 text-primary">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px]">AI is responding...</span>
                </div>
              )}
            </div>
          </div>

          {/* Analytics Cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Clock, label: "Avg. Call Duration", value: "3m 42s" },
              { icon: BarChart3, label: "Resolution Rate", value: "97%" },
              { icon: Calendar, label: "Appointments Booked", value: "156" },
              { icon: Globe, label: "Languages Supported", value: "12" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="glass rounded-xl p-4 cursor-default"
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(99, 102, 241, 0.15)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs text-muted">{stat.label}</span>
                </div>
                <p className="text-xl font-bold text-foreground">
                  <AnimatedCounter value={stat.value} />
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
