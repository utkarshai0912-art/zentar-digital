"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useRef } from "react";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  gradient?: boolean;
  grid?: boolean;
}

export default function Section({ children, className, id, gradient, grid }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 md:py-32 px-4 overflow-hidden",
        gradient && "animated-gradient",
        grid && "grid-bg",
        className
      )}
    >
      <div className="max-w-7xl mx-auto relative z-10">{children}</div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  badge,
  align = "center",
}: {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={cn(
        "max-w-3xl mb-16",
        align === "center" && "mx-auto text-center"
      )}
    >
      {badge && (
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary/10 text-primary border border-primary/20 mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
