"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Bot, Briefcase, Star, Clock, Timer, Cpu, Sparkles } from "lucide-react";
import Section from "@/components/ui/Section";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { icon: Bot, value: 100, suffix: "+", label: "AI Automations", color: "#3b82f6" },
  { icon: Briefcase, value: 50, suffix: "+", label: "Business Projects", color: "#8b5cf6" },
  { icon: Star, value: 99, suffix: "%", label: "Client Satisfaction", color: "#06b6d4" },
  { icon: Clock, value: 24, suffix: "/7", label: "AI Availability", color: "#22c55e" },
  { icon: Timer, value: 10, suffix: "K+", label: "Hours Automated", color: "#f59e0b" },
  { icon: Cpu, value: 5, suffix: "M+", label: "Tasks Processed", color: "#ef4444" },
];

function StatRing({ value, maxValue = 100, color, delay = 0 }: { value: number; maxValue?: number; color: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [progress, setProgress] = useState(0);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const normalizedValue = Math.min(value / maxValue, 1);

  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(() => {
      const duration = 1500;
      const startTime = performance.now();
      const animate = (now: number) => {
        const elapsed = now - startTime;
        const p = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const easeOut = 1 - Math.pow(1 - p, 3);
        setProgress(easeOut * normalizedValue);
        if (p < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, delay);
    return () => clearTimeout(timer);
  }, [inView, normalizedValue, delay]);

  const offset = circumference * (1 - progress);

  return (
    <div ref={ref} className="relative w-20 h-20 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50" cy="50" r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="4"
        />
        {/* Progress circle */}
        <motion.circle
          cx="50" cy="50" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="drop-shadow-[0_0_6px_rgba(59,130,246,0.3)]"
        />
      </svg>
    </div>
  );
}

export default function Stats() {
  return (
    <Section className="py-24 bg-surface relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-cyan/5" />
        {/* Animated grid lines */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{
            backgroundImage: "linear-gradient(90deg, rgba(59,130,246,1) 1px, transparent 1px), linear-gradient(rgba(59,130,246,1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }} />
        </div>
        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/20"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-10"
      >
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-xs text-muted uppercase tracking-widest mb-12"
        >
          Our Impact by the Numbers
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.2, 0.65, 0.3, 0.9] }}
              className="text-center group"
            >
              <StatRing value={stat.value} color={stat.color} delay={index * 200} />

              {/* Icon */}
              <motion.div
                className="relative -mt-12 mb-3"
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-background to-surface border border-border flex items-center justify-center mx-auto shadow-lg">
                  <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
              </motion.div>

              {/* Number */}
              <div className="text-3xl md:text-4xl font-bold mb-1" style={{ color: stat.color }}>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
