"use client";

import { useRef, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  PieChart,
  Activity,
  Users,
  DollarSign,
  Target,
  LineChart,
  Database,
  Smartphone,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";

const dashboards = [
  { icon: BarChart3, title: "Live Analytics", desc: "Real-time business metrics and KPIs", color: "from-blue-500 to-cyan-500" },
  { icon: TrendingUp, title: "Sales Dashboard", desc: "Sales performance and forecasting", color: "from-green-500 to-emerald-500" },
  { icon: Database, title: "CRM Dashboard", desc: "Customer relationships and pipeline", color: "from-purple-500 to-pink-500" },
  { icon: Activity, title: "AI Workflow Dashboard", desc: "Automation performance metrics", color: "from-orange-500 to-red-500" },
  { icon: Target, title: "Business Insights", desc: "Actionable business intelligence", color: "from-indigo-500 to-violet-500" },
  { icon: BarChart3, title: "Automation Metrics", desc: "ROI and efficiency tracking", color: "from-teal-500 to-cyan-500" },
  { icon: Users, title: "Customer Reports", desc: "Customer analytics and segments", color: "from-rose-500 to-pink-500" },
  { icon: DollarSign, title: "Revenue Charts", desc: "Revenue analysis and projections", color: "from-amber-500 to-orange-500" },
];

const barHeights = [40, 65, 45, 80, 55, 90, 70];

function DashboardCard({
  db,
  index,
}: {
  db: (typeof dashboards)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D tilt
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 30 });
  const rotateX = useTransform(springY, [0, 1], [8, -8]);
  const rotateY = useTransform(springX, [0, 1], [-8, 8]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setIsHovered(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  // Stagger entry direction: odd positions (1st, 3rd, 5th...) from left, even from right
  const fromLeft = (index + 1) % 2 !== 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: fromLeft ? -40 : 40, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative glass rounded-2xl p-6 cursor-pointer overflow-hidden transition-shadow duration-500"
    >
      {/* Gradient edge reveal on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-br from-primary/20 via-accent/10 to-transparent"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Shimmer line effect on hover */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent pointer-events-none"
        animate={{ x: isHovered ? "100%" : "-100%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />

      {/* SVG line chart with draw-on animation */}
      <div className="absolute top-0 right-0 w-24 h-24 opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <motion.path
            d="M0,80 Q20,70 40,60 Q60,30 80,35 Q90,15 100,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, delay: 0.3, ease: "easeInOut" }}
          />
        </svg>
      </div>

      {/* Floating icon animation (gentle bob) */}
      <motion.div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${db.color} flex items-center justify-center mb-4 relative z-[1]`}
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 3 + index * 0.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <db.icon className="w-6 h-6 text-white" />
      </motion.div>

      <h3 className="text-base font-semibold text-foreground mb-1 relative z-[1]">
        {db.title}
      </h3>
      <p className="text-sm text-muted relative z-[1]">{db.desc}</p>

      {/* Animated bar charts that grow up on hover/in-view */}
      <div className="mt-4 flex items-end gap-1 h-8 relative z-[1]">
        {barHeights.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/30 to-primary/10 group-hover:from-primary/50 group-hover:to-primary/30"
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 0.1 + i * 0.06 + index * 0.03,
              ease: "easeOut",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function DashboardShowcase() {
  return (
    <Section id="dashboards" className="bg-background">
      <SectionHeader
        badge="Dashboard Showcase"
        title="Powerful Analytics Dashboards"
        subtitle="Gain complete visibility into your business with our stunning, data-rich dashboards powered by real-time AI analytics."
      />

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        style={{ perspective: 1000 }}
      >
        {dashboards.map((db, index) => (
          <DashboardCard key={db.title} db={db} index={index} />
        ))}
      </div>
    </Section>
  );
}
