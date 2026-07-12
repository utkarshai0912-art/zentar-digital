"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ClipboardList,
  Lightbulb,
  Cpu,
  Code2,
  TestTube,
  Rocket,
  RefreshCw,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";

const steps = [
  { icon: ClipboardList, title: "Business Consultation", desc: "We start by understanding your business, goals, and pain points to identify the best AI automation opportunities." },
  { icon: Lightbulb, title: "Strategy Planning", desc: "Our experts design a tailored AI strategy aligned with your business objectives and budget." },
  { icon: Cpu, title: "AI Solution Design", desc: "We architect custom AI solutions that integrate seamlessly with your existing systems." },
  { icon: Code2, title: "Development", desc: "Our engineering team builds and configures your AI system using cutting-edge technologies." },
  { icon: TestTube, title: "Testing", desc: "Rigorous testing ensures your AI solution performs flawlessly across all scenarios." },
  { icon: Rocket, title: "Deployment", desc: "We deploy your solution with zero downtime and provide comprehensive team training." },
  { icon: RefreshCw, title: "Ongoing Support & Optimization", desc: "Continuous monitoring, updates, and optimization to keep your AI systems at peak performance." },
];

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      style={{ transformStyle: "preserve-3d", perspective: "600px" }}
    >
      {children}
    </motion.div>
  );
}

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 0.15], [0, 1]);

  return (
    <Section id="process" grid className="bg-background">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 40, 0], y: [0, 30, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/5 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -15, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-12 w-3 h-3 rounded-full bg-primary/30 blur-sm"
        />
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/3 left-12 w-2 h-2 rounded-full bg-accent/30 blur-sm"
        />
        <motion.div
          animate={{ x: [0, 15, 0], y: [0, -10, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/2 right-1/4 w-4 h-4 rounded-full bg-cyan/20 blur-sm"
        />
      </div>

      <SectionHeader
        badge="How It Works"
        title="Your Journey to AI Transformation"
        subtitle="A proven methodology that takes you from consultation to full-scale AI deployment with minimal disruption."
      />

      <div ref={containerRef} className="relative max-w-4xl mx-auto">
        {/* Vertical connecting line with progressive draw animation */}
        <motion.div
          style={{ scaleY: lineScale, transformOrigin: "top" }}
          className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-cyan/20 -translate-x-1/2 hidden md:block"
        />

        <div className="space-y-12 md:space-y-24">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.1 }}
              className={`relative flex flex-col md:flex-row items-start gap-6 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Numbered circle with scale bounce */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 15,
                  delay: index * 0.08,
                }}
                className={`absolute left-0 md:left-1/2 -translate-x-1/2 z-10 flex-shrink-0 ${
                  index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                  className="w-16 h-16 rounded-full bg-surface border-2 border-primary/30 flex items-center justify-center shadow-lg shadow-primary/10"
                >
                  <span className="text-xl font-bold gradient-text">{index + 1}</span>
                </motion.div>
              </motion.div>

              {/* Content Card with alternating slide direction and parallax feel */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60, y: 30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] ${
                  index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"
                }`}
              >
                <TiltCard>
                  <div className={`glass rounded-2xl p-6 ${
                    index % 2 === 0 ? "md:text-right" : ""
                  }`}>
                    <div className={`flex items-center gap-3 mb-3 ${
                      index % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}>
                      {/* Icon with gentle pulse and hover wiggle */}
                      <motion.div
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        whileHover={{ rotate: [0, -10, 10, -5, 0], transition: { duration: 0.5 } }}
                        className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center"
                      >
                        <step.icon className="w-5 h-5 text-primary" />
                      </motion.div>
                      <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
                  </div>
                </TiltCard>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
