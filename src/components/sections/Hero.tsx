"use client";

import { useEffect, useMemo, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Play,
  Sparkles,
  BarChart3,
  MessageSquare,
  Zap,
  Bot,
  Cpu,
  Brain,
  Globe,
  TrendingUp,
} from "lucide-react";
import Button from "@/components/ui/Button";
import ParticleBackground from "@/components/effects/ParticleBackground";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/** Split headline into characters for a true typewriter feel. */
const headlineChars = "Transform Your Business".split("");
const gradientChars = "with AI Automation".split("");

/** Subtitle is split into words for a word-by-word fade-up. */
const subtitleWords =
  "Unlock the power of artificial intelligence to automate, grow, and scale your business. ZENTAR DIGITAL delivers cutting-edge AI solutions that transform operations, boost revenue, and give you a competitive edge.".split(
    " "
  );

const floatingCards = [
  {
    icon: BarChart3,
    label: "Revenue +230%",
    value: "+230%",
    color: "from-blue-500 to-cyan-500",
    glow: "rgba(59,130,246,0.25)",
    x: "12%",
    y: "18%",
    delay: 0,
  },
  {
    icon: MessageSquare,
    label: "AI Chat Active",
    value: "24/7",
    color: "from-purple-500 to-pink-500",
    glow: "rgba(168,85,247,0.25)",
    x: "78%",
    y: "12%",
    delay: 0.4,
  },
  {
    icon: Zap,
    label: "Tasks Automated",
    value: "10K+",
    color: "from-amber-500 to-orange-500",
    glow: "rgba(245,158,11,0.25)",
    x: "8%",
    y: "68%",
    delay: 0.8,
  },
  {
    icon: Bot,
    label: "Voice Agent Live",
    value: "Active",
    color: "from-emerald-500 to-teal-500",
    glow: "rgba(16,185,129,0.25)",
    x: "82%",
    y: "62%",
    delay: 1.2,
  },
  {
    icon: TrendingUp,
    label: "Conversion Rate",
    value: "+185%",
    color: "from-violet-500 to-purple-500",
    glow: "rgba(139,92,246,0.25)",
    x: "50%",
    y: "85%",
    delay: 0.6,
  },
];

const floatingIcons = [
  { Icon: Cpu, x: "5%", y: "8%", delay: 0, size: 22 },
  { Icon: Brain, x: "93%", y: "28%", delay: 1.5, size: 26 },
  { Icon: Globe, x: "50%", y: "88%", delay: 3, size: 20 },
  { Icon: Zap, x: "88%", y: "80%", delay: 2, size: 18 },
  { Icon: Sparkles, x: "15%", y: "78%", delay: 2.5, size: 16 },
];

/** Shared list for the marquee (duplicated so the scroll feels infinite). */
const companyNames = [
  "TechCorp",
  "InnovateAI",
  "DataFlow",
  "CloudBase",
  "NexGen",
  "AlphaTech",
];

/* ------------------------------------------------------------------ */
/*  Geometric shapes data                                              */
/* ------------------------------------------------------------------ */

interface GeometricShapeData {
  type: "diamond" | "circle" | "hexagon";
  x: string;
  y: string;
  size: number;
  color: string;
  borderColor: string;
  animDuration: number;
  animDelay: number;
}

const geometricShapes: GeometricShapeData[] = [
  {
    type: "diamond",
    x: "10%",
    y: "20%",
    size: 140,
    color: "rgba(59,130,246,0.08)",
    borderColor: "rgba(59,130,246,0.15)",
    animDuration: 14,
    animDelay: 0,
  },
  {
    type: "circle",
    x: "80%",
    y: "15%",
    size: 220,
    color: "rgba(139,92,246,0.06)",
    borderColor: "rgba(139,92,246,0.10)",
    animDuration: 10,
    animDelay: 1,
  },
  {
    type: "hexagon",
    x: "12%",
    y: "70%",
    size: 120,
    color: "rgba(6,182,212,0.07)",
    borderColor: "rgba(6,182,212,0.12)",
    animDuration: 12,
    animDelay: 2,
  },
  {
    type: "diamond",
    x: "76%",
    y: "75%",
    size: 100,
    color: "rgba(245,158,11,0.06)",
    borderColor: "rgba(245,158,11,0.10)",
    animDuration: 16,
    animDelay: 1.5,
  },
  {
    type: "circle",
    x: "48%",
    y: "4%",
    size: 180,
    color: "rgba(6,182,212,0.05)",
    borderColor: "rgba(6,182,212,0.08)",
    animDuration: 11,
    animDelay: 0.5,
  },
  {
    type: "hexagon",
    x: "90%",
    y: "50%",
    size: 90,
    color: "rgba(168,85,247,0.06)",
    borderColor: "rgba(168,85,247,0.10)",
    animDuration: 13,
    animDelay: 3,
  },
];

/* ------------------------------------------------------------------ */
/*  Morphing orbs data (6+ total)                                      */
/* ------------------------------------------------------------------ */

interface OrbData {
  x: string;
  y: string;
  width: number;
  height: number;
  blur: number;
  colors: string[];
  duration: number;
  delay: number;
}

const orbs: OrbData[] = [
  {
    x: "25%",
    y: "25%",
    width: 600,
    height: 600,
    blur: 160,
    colors: [
      "radial-gradient(circle, rgba(59,130,246,0.18), transparent 70%)",
      "radial-gradient(circle, rgba(139,92,246,0.18), transparent 70%)",
      "radial-gradient(circle, rgba(6,182,212,0.18), transparent 70%)",
      "radial-gradient(circle, rgba(59,130,246,0.18), transparent 70%)",
    ],
    duration: 28,
    delay: 0,
  },
  {
    x: "75%",
    y: "30%",
    width: 450,
    height: 450,
    blur: 140,
    colors: [
      "radial-gradient(circle, rgba(168,85,247,0.14), transparent 70%)",
      "radial-gradient(circle, rgba(236,72,153,0.14), transparent 70%)",
      "radial-gradient(circle, rgba(168,85,247,0.14), transparent 70%)",
      "radial-gradient(circle, rgba(59,130,246,0.14), transparent 70%)",
    ],
    duration: 24,
    delay: 0,
  },
  {
    x: "50%",
    y: "60%",
    width: 350,
    height: 350,
    blur: 120,
    colors: [
      "radial-gradient(circle, rgba(6,182,212,0.14), transparent 70%)",
      "radial-gradient(circle, rgba(16,185,129,0.14), transparent 70%)",
      "radial-gradient(circle, rgba(6,182,212,0.14), transparent 70%)",
      "radial-gradient(circle, rgba(59,130,246,0.14), transparent 70%)",
    ],
    duration: 18,
    delay: 0,
  },
  {
    x: "15%",
    y: "10%",
    width: 200,
    height: 200,
    blur: 100,
    colors: [
      "radial-gradient(circle, rgba(244,63,94,0.12), transparent 70%)",
      "radial-gradient(circle, rgba(168,85,247,0.12), transparent 70%)",
      "radial-gradient(circle, rgba(244,63,94,0.12), transparent 70%)",
    ],
    duration: 16,
    delay: 0,
  },
  {
    x: "85%",
    y: "70%",
    width: 300,
    height: 300,
    blur: 130,
    colors: [
      "radial-gradient(circle, rgba(59,130,246,0.10), transparent 70%)",
      "radial-gradient(circle, rgba(6,182,212,0.10), transparent 70%)",
      "radial-gradient(circle, rgba(59,130,246,0.10), transparent 70%)",
    ],
    duration: 20,
    delay: 0.5,
  },
  {
    x: "35%",
    y: "80%",
    width: 250,
    height: 250,
    blur: 110,
    colors: [
      "radial-gradient(circle, rgba(139,92,246,0.10), transparent 70%)",
      "radial-gradient(circle, rgba(244,63,94,0.10), transparent 70%)",
      "radial-gradient(circle, rgba(139,92,246,0.10), transparent 70%)",
    ],
    duration: 22,
    delay: 1,
  },
  {
    x: "5%",
    y: "50%",
    width: 280,
    height: 280,
    blur: 120,
    colors: [
      "radial-gradient(circle, rgba(6,182,212,0.08), transparent 70%)",
      "radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)",
      "radial-gradient(circle, rgba(6,182,212,0.08), transparent 70%)",
    ],
    duration: 26,
    delay: 0.3,
  },
];

/* ------------------------------------------------------------------ */
/*  Variants                                                           */
/* ------------------------------------------------------------------ */

const subtitleContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.025, delayChildren: 1.5 },
  },
};

const subtitleWordVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

/* ------------------------------------------------------------------ */
/*  Sub-component: Individual geometric shape element                   */
/* ------------------------------------------------------------------ */

function GeometricShapeElement({ shape }: { shape: GeometricShapeData }) {
  const baseStyle: React.CSSProperties = {
    left: shape.x,
    top: shape.y,
    width: shape.size,
    height: shape.size,
    position: "absolute",
    pointerEvents: "none",
  };

  if (shape.type === "diamond") {
    return (
      <motion.div
        className="absolute"
        style={baseStyle}
        animate={{
          rotate: [45, 57, 45],
          scale: [1, 1.06, 1],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: shape.animDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: shape.animDelay,
        }}
      >
        <div
          className="w-full h-full"
          style={{
            background: shape.color,
            border: `1px solid ${shape.borderColor}`,
            backdropFilter: "blur(6px)",
            filter: "blur(2px)",
            transform: "rotate(45deg)",
            borderRadius: "4px",
          }}
        />
      </motion.div>
    );
  }

  if (shape.type === "circle") {
    return (
      <motion.div
        className="absolute rounded-full"
        style={{
          ...baseStyle,
          background: `radial-gradient(circle at 30% 30%, ${shape.color}, transparent)`,
          border: `1px solid ${shape.borderColor}`,
          filter: "blur(60px)",
        }}
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.25, 0.55, 0.25],
          x: [0, 8, -8, 0],
          y: [0, -8, 8, 0],
        }}
        transition={{
          duration: shape.animDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: shape.animDelay,
        }}
      />
    );
  }

  /* hexagon */
  return (
    <motion.div
      className="absolute"
      style={baseStyle}
      animate={{
        rotate: [0, 360],
        scale: [1, 1.04, 1],
        opacity: [0.2, 0.4, 0.2],
      }}
      transition={{
        duration: shape.animDuration * 2,
        repeat: Infinity,
        ease: "linear",
        delay: shape.animDelay,
      }}
    >
      <div
        className="w-full h-full"
        style={{
          background: shape.color,
          border: `1px solid ${shape.borderColor}`,
          backdropFilter: "blur(4px)",
          filter: "blur(1px)",
          clipPath:
            "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }}
      />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function Hero() {
  /* ── Parallax mouse tracking with spring smoothing ── */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 75, damping: 30 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 75, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  /* Transform values for three depth layers (different intensity) */
  const bgX = useTransform(smoothMouseX, [-1, 1], [-12, 12]);
  const bgY = useTransform(smoothMouseY, [-1, 1], [-12, 12]);
  const midX = useTransform(smoothMouseX, [-1, 1], [-25, 25]);
  const midY = useTransform(smoothMouseY, [-1, 1], [-25, 25]);
  const fgX = useTransform(smoothMouseX, [-1, 1], [-45, 45]);
  const fgY = useTransform(smoothMouseY, [-1, 1], [-45, 45]);

  /* ── Light sweep visibility ── */
  const [showSweep, setShowSweep] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSweep(false), 3200);
    return () => clearTimeout(timer);
  }, []);

  /* ── Deterministic pseudo-random offsets per card ── */
  const cardDurations = useMemo(
    () => floatingCards.map(() => 2.5 + Math.random() * 1.5),
    []
  );

  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* ============================================================ */}
      /*  CINEMATIC LIGHT SWEEP (single pass on load)                  */
      {/* ============================================================ */}
      {showSweep && (
        <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden">
          {/* Primary wide sweep */}
          <motion.div
            className="absolute inset-y-0 w-[50%]"
            initial={{ left: "-50%" }}
            animate={{ left: "150%" }}
            transition={{
              duration: 1.8,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.5,
            }}
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(59,130,246,0.10), rgba(139,92,246,0.10), transparent)",
              filter: "blur(80px)",
              transform: "skewX(-20deg)",
            }}
          />
          {/* Secondary narrower sweep for depth layering */}
          <motion.div
            className="absolute inset-y-0 w-[30%]"
            initial={{ left: "-30%" }}
            animate={{ left: "130%" }}
            transition={{
              duration: 2.2,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.7,
            }}
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(168,85,247,0.06), transparent)",
              filter: "blur(120px)",
              transform: "skewX(-15deg)",
            }}
          />
        </div>
      )}

      {/* ============================================================ */}
      /*  3D DEPTH LAYERS  (parallax on mouse move)                    */
      {/* ============================================================ */}
      <div className="absolute inset-0">
        {/* ─── LAYER 1 – Far background (orbs, grid, particles) ─── */}
        <motion.div
          className="absolute inset-0"
          style={{ x: bgX, y: bgY }}
        >
          {/* Base gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-accent/5 to-background" />

          {/* 7 morphing blob orbs */}
          {orbs.map((orb, i) => (
            <motion.div
              key={`orb-${i}`}
              className={cn(
                "absolute rounded-full blob-morph",
                i === 0 && "opacity-80",
                i === 1 && "opacity-70",
                i === 2 && "opacity-60",
                i >= 3 && "opacity-50"
              )}
              style={{
                top: orb.y,
                left: orb.x,
                width: orb.width,
                height: orb.height,
                filter: `blur(${orb.blur}px)`,
              }}
              animate={{
                x: [0, 60, -50, 40, 0],
                y: [0, -50, 60, -30, 0],
                scale: [1, 1.1, 0.92, 1.05, 1],
                background: orb.colors,
              }}
              transition={{
                duration: orb.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: orb.delay,
              }}
            />
          ))}

          {/* Grid overlay for extra depth */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <ParticleBackground />
        </motion.div>

        {/* ─── LAYER 2 – Mid background (geometric shapes) ─── */}
        <motion.div
          className="absolute inset-0"
          style={{ x: midX, y: midY }}
        >
          {geometricShapes.map((shape, i) => (
            <GeometricShapeElement key={`shape-${i}`} shape={shape} />
          ))}
        </motion.div>

        {/* ─── LAYER 3 – Foreground (floating icons + dashboard cards) ─── */}
        <motion.div
          className="absolute inset-0"
          style={{ x: fgX, y: fgY }}
        >
          {/* Floating decorative icons */}
          {floatingIcons.map(({ Icon, x, y, delay, size }) => (
            <motion.div
              key={`ficon-${x}`}
              className="absolute hidden sm:block"
              style={{ left: x, top: y }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay, duration: 1.5, ease: "easeOut" }}
            >
              <motion.div
                animate={{
                  y: [-16, 16, -16],
                  rotate: [0, 6, -6, 0],
                  opacity: [0.18, 0.35, 0.18],
                }}
                transition={{
                  duration: 5 + (delay % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: delay * 0.5,
                }}
              >
                <Icon size={size} className="text-primary" />
              </motion.div>
            </motion.div>
          ))}

          {/* Floating dashboard cards – enhanced premium glass */}
          {floatingCards.map((card, idx) => (
            <motion.div
              key={card.label}
              className={`absolute ${idx < 3 ? "flex" : "hidden md:flex"} items-center gap-2 md:gap-3 px-2 md:px-4 py-2 md:py-3 rounded-xl glass shadow-2xl`}
              style={{
                left: card.x,
                top: card.y,
                transformStyle: "preserve-3d",
                perspective: "800px",
              } as React.CSSProperties}
              initial={{ opacity: 0, y: 40, scale: 0.8 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                delay: card.delay + 0.5,
                duration: 0.9,
                ease: [0.2, 0.65, 0.3, 0.9],
              }}
              whileHover={{
                scale: 1.08,
                y: -4,
                borderColor: card.glow.replace("0.25", "0.5"),
                boxShadow: `0 12px 40px ${card.glow}`,
                transition: { duration: 0.25 },
              }}
            >
              {/* Outer glow ring with pulsing */}
              <motion.div
                className="absolute -inset-[3px] rounded-xl opacity-0"
                style={{
                  background: `linear-gradient(135deg, ${card.glow.replace("0.25", "0.4")}, transparent 70%)`,
                  filter: "blur(8px)",
                  zIndex: -1,
                }}
                animate={{
                  opacity: [0, 0.6, 0],
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: card.delay * 0.8,
                }}
              />

              {/* Continuous gentle float */}
              <motion.div
                className="flex items-center gap-2 md:gap-3"
                animate={{
                  y: [0, -4, 0],
                }}
                transition={{
                  duration: cardDurations[idx],
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: card.delay * 0.5,
                }}
              >
                {/* Icon container with enhanced pulsing glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.08, 1],
                    boxShadow: [
                      `0 0 0 0 ${card.glow}`,
                      `0 0 24px 6px ${card.glow}`,
                      `0 0 0 0 ${card.glow}`,
                    ],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: card.delay * 0.6,
                  }}
                  className={`w-7 h-7 md:w-9 md:h-9 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg shrink-0`}
                >
                  <card.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </motion.div>

                <div>
                  <span className="text-[8px] md:text-[10px] text-muted uppercase tracking-wider">
                    {card.label}
                  </span>
                  <motion.p
                    className="text-xs md:text-sm font-bold text-foreground"
                    animate={{ opacity: [0.85, 1, 0.85] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: card.delay * 0.4,
                    }}
                  >
                    {card.value}
                  </motion.p>
                </div>
              </motion.div>

              {/* Internal glow overlay */}
              <motion.div
                className={`absolute inset-0 rounded-xl bg-gradient-to-br ${card.color} pointer-events-none`}
                animate={{ opacity: [0, 0.06, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: card.delay,
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ============================================================ */}
      /*  MAIN CONTENT                                                 */
      {/* ============================================================ */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col items-center justify-center py-20 md:py-24 text-center">
        {/* -------- BADGE (enhanced with glow ring) -------- */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }}
          className="mb-8 relative"
        >
          {/* Expanded glow aura behind badge */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ filter: "blur(20px)" }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-36 h-10 rounded-full bg-gradient-to-r from-primary/25 via-accent/25 to-cyan/25" />
          </motion.div>

          <motion.span
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium bg-primary/10 border border-primary/20 text-primary relative"
            whileHover={{
              scale: 1.05,
              borderColor: "rgba(59,130,246,0.5)",
              boxShadow: "0 0 30px rgba(59,130,246,0.25)",
            }}
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-3.5 h-3.5" />
            </motion.div>
            AI-Powered Digital Transformation
            {/* Animated live indicator dot */}
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.span>
        </motion.div>

        {/* -------- HEADLINE (character-by-character with dramatic overshoot) -------- */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-4">
          {/* Line 1: "Transform Your Business" */}
          <span className="inline-flex flex-wrap justify-center">
            {headlineChars.map((char, i) => (
              <motion.span
                key={`hl-${i}`}
                custom={i}
                initial={{
                  opacity: 0,
                  y: 60,
                  rotateX: -40,
                  scale: 0.8,
                  filter: "blur(8px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.55,
                  delay: 0.3 + i * 0.04,
                  ease: [0.17, 0.84, 0.44, 1.3],
                }}
                className="text-white"
                style={{ whiteSpace: "pre" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
          <br />
          {/* Line 2: "with AI Automation" */}
          <span className="inline-flex flex-wrap justify-center">
            {gradientChars.map((char, i) => (
              <motion.span
                key={`gl-${i}`}
                initial={{
                  opacity: 0,
                  y: 60,
                  rotateX: -40,
                  scale: 0.8,
                  filter: "blur(8px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.55,
                  delay: 0.8 + i * 0.04,
                  ease: [0.17, 0.84, 0.44, 1.3],
                }}
                className="gradient-text"
                style={{ whiteSpace: "pre" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* -------- DESCRIPTION (word-by-word fade-up) -------- */}
        <motion.p
          className="mt-6 text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed"
          variants={subtitleContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {subtitleWords.map((word, i) => (
            <motion.span
              key={i}
              variants={subtitleWordVariants}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>

        {/* -------- CTA BUTTONS -------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA – gradient with shimmer animation */}
          <motion.div
            className="relative"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Shimmer line that sweeps across */}
            <motion.div
              className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none"
            >
              <motion.div
                className="absolute inset-0"
                animate={{
                  x: ["-100%", "200%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 2,
                }}
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
                  width: "50%",
                  transform: "skewX(-20deg)",
                }}
              />
            </motion.div>
            <Button
              variant="gradient"
              size="lg"
              onClick={() => (window.location.href = "#contact")}
            >
              Book Free Consultation
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </Button>
            {/* External pulse glow */}
            <motion.div
              className="absolute -inset-1 rounded-xl opacity-0 pointer-events-none"
              animate={{ opacity: [0, 0.3, 0] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 3,
              }}
              style={{
                background:
                  "linear-gradient(135deg, rgba(59,130,246,0.3), rgba(139,92,246,0.3))",
                filter: "blur(12px)",
                zIndex: -1,
              }}
            />
          </motion.div>

          {/* Secondary CTA – glass-style with hover glow */}
          <motion.div
            className="relative"
            whileHover={{
              scale: 1.06,
            }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Hover-expanding glow aura */}
            <motion.div
              className="absolute -inset-1 rounded-xl opacity-0 pointer-events-none"
              whileHover={{ opacity: 0.25 }}
              style={{
                background:
                  "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))",
                filter: "blur(16px)",
                zIndex: -1,
              }}
            />
            <Button
              variant="outline"
              size="lg"
              onClick={() => (window.location.href = "#services")}
            >
              <Play className="w-5 h-5" />
              Get Started
            </Button>
          </motion.div>
        </motion.div>

        {/* -------- TRUSTED COMPANIES (marquee with gradient edge glow) -------- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 0.6 }}
          className="mt-8 md:mt-10"
        >
          <p className="text-xs text-muted uppercase tracking-widest mb-6">
            Trusted by innovative companies worldwide
          </p>

          <div className="relative">
            {/* Gradient edge glows (left + right) */}
            <div className="absolute left-0 top-0 bottom-0 w-20 z-20 pointer-events-none bg-gradient-to-r from-background to-transparent" />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-20 pointer-events-none bg-gradient-to-l from-background to-transparent" />

            {/* Scrolling marquee */}
            <div className="overflow-hidden mask-edges">
              <motion.div
                className="flex gap-16"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {/* Two copies so there is never a visible gap */}
                {[...companyNames, ...companyNames].map((name, i) => (
                  <motion.span
                    key={`${name}-${i}`}
                    className="text-base md:text-lg font-bold whitespace-nowrap transition-colors duration-300"
                    style={{ color: "rgba(255,255,255,0.15)" }}
                    whileHover={{
                      color: "rgba(255,255,255,0.8)",
                      scale: 1.05,
                      textShadow:
                        "0 0 20px rgba(59,130,246,0.4), 0 0 40px rgba(59,130,246,0.2)",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                  >
                    {name}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
