"use client";

import { motion, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import Section from "@/components/ui/Section";

const companies = [
  "TechCorp", "InnovateAI", "DataFlow", "CloudBase", "NexGen",
  "AlphaTech", "QuantumSoft", "PulseTech", "VertexAI", "StrataDB",
  "NovaTech", "OrbitDigital", "CypherSoft", "ApexSystems", "FusionAI",
];

const shapePaths = [
  "M6,2 L10,6 L6,10 L2,6 Z", // diamond
  "M2,2 L10,2 L10,10 L2,10 Z", // square
  "M6,1 L11,6 L6,11 L1,6 Z", // diamond rotated
  "M6,1 L11,8 L3,8 Z", // triangle
  "M3,1 L9,1 L11,6 L9,11 L3,11 L1,6 Z", // hexagon
];

const shapeColors = [
  "#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4",
  "#a855f7", "#ec4899", "#14b8a6",
];

export default function TrustedCompanies() {
  const x = useMotionValue(0);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    controlsRef.current = animate(x, -50, {
      duration: 30,
      repeat: Infinity,
      ease: "linear",
      repeatType: "loop",
    });
    return () => controlsRef.current?.stop();
  }, [x]);

  return (
    <Section className="py-16 md:py-20 bg-surface/50 border-y border-border relative overflow-hidden">
      {/* Subtle grid background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Decorative gradient overlays on edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-surface/80 to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-surface/80 to-transparent pointer-events-none z-10" />

      <p className="text-center text-xs text-muted uppercase tracking-widest mb-10 relative z-0">
        Trusted by leading businesses, startups, and enterprises
      </p>
      <div
        className="overflow-hidden mask-edges relative"
        onMouseEnter={() => controlsRef.current?.pause()}
        onMouseLeave={() => controlsRef.current?.play()}
      >
        <motion.div
          className="flex gap-16"
          style={{ x }}
        >
          {[...companies, ...companies].map((name, i) => {
            const shapeIndex = i % shapePaths.length;
            const colorIndex = i % shapeColors.length;
            return (
              <motion.span
                key={`${name}-${i}`}
                className="text-lg md:text-xl font-bold text-foreground/20 whitespace-nowrap flex items-center gap-2"
                whileHover={{
                  color: "rgba(99, 102, 241, 0.6)",
                  textShadow: "0 0 20px rgba(99, 102, 241, 0.3)",
                  transition: { duration: 0.2 },
                }}
              >
                {/* Simple geometric icon placeholder */}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 12 12"
                  className="flex-shrink-0"
                >
                  <path
                    d={shapePaths[shapeIndex]}
                    fill={shapeColors[colorIndex]}
                    opacity="0.35"
                  />
                </svg>
                {name}
              </motion.span>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}
