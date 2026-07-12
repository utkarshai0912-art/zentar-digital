"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  Brain, Zap, Shield, Building2, HeadphonesIcon, Cpu,
  Code2, Wallet, RefreshCw, ArrowUpRight,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";

const reasons = [
  { icon: Brain, title: "AI Experts", desc: "Team of specialized AI engineers and data scientists" },
  { icon: Zap, title: "Fast Delivery", desc: "Rapid deployment with agile methodology" },
  { icon: Shield, title: "Enterprise Security", desc: "Bank-grade security and data protection" },
  { icon: Building2, title: "Scalable Architecture", desc: "Solutions that grow with your business" },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Round-the-clock technical support" },
  { icon: Cpu, title: "Modern Technologies", desc: "Cutting-edge AI and cloud technologies" },
  { icon: Code2, title: "Custom Development", desc: "Tailored solutions for your unique needs" },
  { icon: Wallet, title: "Affordable Solutions", desc: "Competitive pricing with maximum ROI" },
  { icon: RefreshCw, title: "Continuous Innovation", desc: "Always evolving with the latest AI advances" },
];

function ReasonCard({ reason, index }: { reason: (typeof reasons)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20, rotateZ: -2 }}
      whileInView={{ opacity: 1, y: 0, rotateZ: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.2, 0.65, 0.3, 0.9] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative glass rounded-2xl p-6 hover:glass-hover transition-colors duration-500 cursor-pointer overflow-hidden"
    >
      {/* Shimmer border line on hover */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        animate={hovered ? { x: ["-100%", "100%"] } : { x: "0%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />

      {/* Background glow on hover */}
      <motion.div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-[60px] pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.5 }}
        transition={{ duration: 0.4 }}
      />

      {/* Icon + Title row */}
      <div className="relative z-10 flex items-center gap-4 mb-3">
        <motion.div
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/10 flex items-center justify-center"
          animate={
            hovered
              ? { scale: 1.1, borderColor: "rgba(59,130,246,0.4)" }
              : { scale: 1, borderColor: "rgba(59,130,246,0.1)" }
          }
          transition={{ duration: 0.3 }}
        >
          <motion.div
            animate={hovered ? { rotate: [0, -10, 10, -10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <reason.icon className="w-6 h-6 text-primary" />
          </motion.div>
        </motion.div>
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {reason.title}
        </h3>
      </div>

      {/* Description */}
      <p className="relative z-10 text-sm text-muted leading-relaxed pl-16">
        {reason.desc}
      </p>

      {/* Arrow indicator on hover */}
      <motion.div
        className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={
          hovered
            ? { opacity: 1, scale: 1, rotate: 0 }
            : { opacity: 0, scale: 0.5, rotate: -45 }
        }
        transition={{ duration: 0.3 }}
      >
        <ArrowUpRight className="w-4 h-4 text-primary" />
      </motion.div>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  return (
    <Section id="why-us" className="bg-background">
      <SectionHeader
        badge="Why Choose Us"
        title="What Sets ZENTAR DIGITAL Apart"
        subtitle="We combine deep AI expertise with a commitment to delivering exceptional results for every client."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-[1000px]">
        {reasons.map((reason, index) => (
          <ReasonCard key={reason.title} reason={reason} index={index} />
        ))}
      </div>
    </Section>
  );
}
