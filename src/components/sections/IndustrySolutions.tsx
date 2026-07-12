"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  Heart, Building2, GraduationCap, UtensilsCrossed, Hotel,
  Banknote, ShoppingBag, Factory, ShoppingCart, Truck, Plane,
  Briefcase, Rocket, Building,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";

const industries = [
  { icon: Heart, title: "Healthcare", desc: "AI-powered patient care, scheduling, and medical records", color: "from-red-500 to-rose-500" },
  { icon: Building2, title: "Real Estate", desc: "Smart property management and lead generation", color: "from-blue-500 to-indigo-500" },
  { icon: GraduationCap, title: "Education", desc: "Automated learning platforms and student engagement", color: "from-green-500 to-emerald-500" },
  { icon: UtensilsCrossed, title: "Restaurants", desc: "Order automation and customer experience", color: "from-orange-500 to-amber-500" },
  { icon: Hotel, title: "Hotels", desc: "Smart hospitality and booking automation", color: "from-purple-500 to-violet-500" },
  { icon: Banknote, title: "Finance", desc: "AI-driven financial analysis and fraud detection", color: "from-yellow-500 to-amber-500" },
  { icon: ShoppingBag, title: "Retail", desc: "Personalized shopping and inventory automation", color: "from-pink-500 to-rose-500" },
  { icon: Factory, title: "Manufacturing", desc: "Smart factory automation and quality control", color: "from-slate-500 to-gray-500" },
  { icon: ShoppingCart, title: "E-commerce", desc: "Automated sales funnels and customer service", color: "from-teal-500 to-cyan-500" },
  { icon: Truck, title: "Logistics", desc: "Route optimization and fleet management", color: "from-amber-500 to-yellow-500" },
  { icon: Plane, title: "Travel", desc: "Smart booking and travel experience automation", color: "from-sky-500 to-blue-500" },
  { icon: Briefcase, title: "Agencies", desc: "Automated workflows and client management", color: "from-indigo-500 to-purple-500" },
  { icon: Rocket, title: "Startups", desc: "Scalable AI solutions for growing businesses", color: "from-cyan-500 to-teal-500" },
  { icon: Building, title: "Enterprises", desc: "Enterprise-grade AI transformation at scale", color: "from-violet-500 to-purple-500" },
];

const tailwindToHex: Record<string, string> = {
  "red-500": "#ef4444",
  "rose-500": "#f43f5e",
  "blue-500": "#3b82f6",
  "indigo-500": "#6366f1",
  "green-500": "#22c55e",
  "emerald-500": "#10b981",
  "orange-500": "#f97316",
  "amber-500": "#f59e0b",
  "purple-500": "#a855f7",
  "violet-500": "#8b5cf6",
  "yellow-500": "#eab308",
  "pink-500": "#ec4899",
  "slate-500": "#64748b",
  "gray-500": "#6b7280",
  "teal-500": "#14b8a6",
  "cyan-500": "#06b6d4",
  "sky-500": "#0ea5e9",
};

function parseGradientToCSS(colorStr: string): string {
  const parts = colorStr.split(" ");
  const fromKey = parts[0]?.replace("from-", "") || "blue-500";
  const toKey = parts[1]?.replace("to-", "") || "purple-500";
  return `linear-gradient(135deg, ${tailwindToHex[fromKey] || "#3b82f6"}, ${tailwindToHex[toKey] || "#8b5cf6"})`;
}

function IndustryCard({ industry, index }: { industry: (typeof industries)[0]; index: number }) {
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

  const borderGradient = parseGradientToCSS(industry.color);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20, rotateZ: -2 }}
      whileInView={{ opacity: 1, y: 0, rotateZ: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.03, ease: [0.2, 0.65, 0.3, 0.9] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative glass rounded-2xl p-6 hover:glass-hover transition-colors duration-500 cursor-pointer overflow-hidden"
    >
      {/* Gradient border on hover using mask-composite technique */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          padding: "1px",
          background: borderGradient,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Background color wash from the industry's gradient */}
      <motion.div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${industry.color} pointer-events-none`}
        animate={{ opacity: hovered ? 0.08 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Icon */}
      <div className="relative z-10 mb-4">
        <motion.div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${industry.color} bg-opacity-20 flex items-center justify-center`}
          animate={hovered ? { scale: 1.1 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            animate={hovered ? { rotate: [0, -10, 10, 0], y: [0, -3, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <industry.icon className="w-6 h-6 text-white" />
          </motion.div>
        </motion.div>
      </div>

      {/* Content */}
      <h3 className="relative z-10 text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {industry.title}
      </h3>
      <p className="relative z-10 text-sm text-muted leading-relaxed">
        {industry.desc}
      </p>
    </motion.div>
  );
}

export default function IndustrySolutions() {
  return (
    <Section id="solutions" grid className="bg-surface">
      <SectionHeader
        badge="Industry Solutions"
        title="AI Solutions for Every Industry"
        subtitle="Tailored AI automation solutions designed for your specific industry needs and challenges."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 perspective-[1000px]">
        {industries.map((industry, index) => (
          <IndustryCard key={industry.title} industry={industry} index={index} />
        ))}
      </div>
    </Section>
  );
}
