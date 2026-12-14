"use client";

import { motion } from "framer-motion";
import {
  Database,
  MessageCircle,
  Mail,
  Phone,
  BarChart3,
  Calendar,
  CreditCard,
  Building2,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";
import { useEffect, useRef, useState } from "react";

interface Node {
  id: string;
  icon: typeof Database;
  label: string;
  x: number;
  y: number;
  color: string;
}

const nodes: Node[] = [
  { id: "crm", icon: Database, label: "CRM", x: 50, y: 15, color: "from-blue-500 to-blue-600" },
  { id: "whatsapp", icon: MessageCircle, label: "WhatsApp", x: 15, y: 35, color: "from-green-500 to-emerald-600" },
  { id: "email", icon: Mail, label: "Email", x: 85, y: 35, color: "from-yellow-500 to-amber-600" },
  { id: "voice", icon: Phone, label: "AI Voice Agent", x: 50, y: 50, color: "from-purple-500 to-pink-600" },
  { id: "database", icon: Database, label: "Customer DB", x: 15, y: 70, color: "from-cyan-500 to-teal-600" },
  { id: "analytics", icon: BarChart3, label: "Analytics", x: 85, y: 70, color: "from-orange-500 to-red-600" },
  { id: "calendar", icon: Calendar, label: "Calendar", x: 30, y: 88, color: "from-indigo-500 to-violet-600" },
  { id: "payments", icon: CreditCard, label: "Payments", x: 70, y: 88, color: "from-emerald-500 to-green-600" },
  { id: "systems", icon: Building2, label: "Business Systems", x: 50, y: 5, color: "from-primary to-accent" },
];

const connections = [
  { from: "systems", to: "crm" },
  { from: "systems", to: "voice" },
  { from: "crm", to: "whatsapp" },
  { from: "crm", to: "email" },
  { from: "crm", to: "voice" },
  { from: "voice", to: "whatsapp" },
  { from: "voice", to: "email" },
  { from: "voice", to: "database" },
  { from: "voice", to: "analytics" },
  { from: "voice", to: "calendar" },
  { from: "voice", to: "payments" },
  { from: "whatsapp", to: "database" },
  { from: "email", to: "database" },
  { from: "database", to: "analytics" },
  { from: "calendar", to: "payments" },
];

function AnimatedConnection({
  x1, y1, x2, y2, delay, index,
}: {
  x1: number; y1: number; x2: number; y2: number; delay: number; index: number;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress((p) => (p + 0.003) % 1);
      }, 16); // ~60fps for smoother animation
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  // Calculate control point for curved line
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 - 30;

  const dotX =
    (1 - progress) * (1 - progress) * x1 +
    2 * (1 - progress) * progress * cx +
    progress * progress * x2;
  const dotY =
    (1 - progress) * (1 - progress) * y1 +
    2 * (1 - progress) * progress * cy +
    progress * progress * y2;

  // Trailing positions for glow trail
  const trailPositions = [0.08, 0.04, 0.02].map((offset) => {
    const p = Math.max(0, progress - offset);
    const tx =
      (1 - p) * (1 - p) * x1 +
      2 * (1 - p) * p * cx +
      p * p * x2;
    const ty =
      (1 - p) * (1 - p) * y1 +
      2 * (1 - p) * p * cy +
      p * p * y2;
    return { tx, ty };
  });

  return (
    <>
      {/* Animated connection line with color shift */}
      <motion.line
        x1={x1} y1={y1} x2={x2} y2={y2}
        className="stroke-primary/10"
        strokeWidth="1"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
      />
      {/* Glow trail circles */}
      {trailPositions.map((pos, i) => (
        <circle
          key={i}
          cx={pos.tx}
          cy={pos.ty}
          r={4 - i}
          className="fill-primary"
          opacity={0.15 - i * 0.04}
        />
      ))}
      {/* Main dot */}
      <circle cx={dotX} cy={dotY} r="3" className="fill-primary" />
    </>
  );
}

export default function AIShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 800, h: 600 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const voiceNode = nodes.find((n) => n.id === "voice")!;

  useEffect(() => {
    const updateDims = () => {
      if (containerRef.current) {
        setDims({
          w: containerRef.current.offsetWidth,
          h: containerRef.current.offsetHeight,
        });
      }
    };
    updateDims();
    window.addEventListener("resize", updateDims);
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  const toPixel = (x: number, y: number) => ({
    px: (x / 100) * dims.w,
    py: (y / 100) * dims.h,
  });

  const voicePos = toPixel(voiceNode.x, voiceNode.y);

  return (
    <Section id="showcase" className="bg-surface">
      <SectionHeader
        badge="AI Integration"
        title="Connected AI Ecosystem"
        subtitle="Watch how our AI systems seamlessly integrate with your entire business infrastructure, creating a unified intelligent automation network."
      />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative w-full aspect-[4/3] max-w-4xl mx-auto"
        ref={containerRef}
      >
        {/* Gradient glow behind central AI Voice Agent node */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            left: voicePos.px,
            top: voicePos.py,
            transform: "translate(-50%, -50%)",
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(139, 92, 246, 0.05) 40%, transparent 70%)",
          }}
          animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.12, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        <svg className="absolute inset-0 w-full h-full">
          {connections.map((conn, i) => {
            const from = nodes.find((n) => n.id === conn.from)!;
            const to = nodes.find((n) => n.id === conn.to)!;
            const f = toPixel(from.x, from.y);
            const t = toPixel(to.x, to.y);
            return (
              <AnimatedConnection
                key={conn.from + conn.to}
                x1={f.px} y1={f.py} x2={t.px} y2={t.py}
                delay={i * 0.1}
                index={i}
              />
            );
          })}
        </svg>

        {nodes.map((node) => {
          const pos = toPixel(node.x, node.y);
          const nodeIndex = nodes.indexOf(node);
          return (
            <motion.div
              key={node.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: pos.px, top: pos.py }}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.18 }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              animate={{
                y: [0, -5, 0, 5, 0],
                filter: [
                  "drop-shadow(0 0 0px rgba(139,92,246,0))",
                  "drop-shadow(0 0 8px rgba(139,92,246,0.3))",
                  "drop-shadow(0 0 0px rgba(139,92,246,0))",
                ],
              }}
              transition={{
                y: {
                  duration: 3 + (nodeIndex % 5) * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                filter: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: nodeIndex * 0.2,
                },
              }}
            >
              <div className="flex flex-col items-center gap-1.5 relative">
                <div
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${node.color} flex items-center justify-center`}
                >
                  <node.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-medium text-muted whitespace-nowrap">
                  {node.label}
                </span>

                {/* Tooltip on hover */}
                {hoveredNode === node.id && (
                  <motion.div
                    className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full bg-surface-light border border-border text-foreground text-[10px] px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg z-20"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {node.label}
                    <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-surface-light" />
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
