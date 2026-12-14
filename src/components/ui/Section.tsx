"use client";

import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  gradient?: boolean;
  grid?: boolean;
}

export default function Section({ children, className, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative py-20 md:py-24 px-6 border-t border-border", className)}
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  badge,
  align = "left",
}: {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "max-w-2xl mb-12",
        align === "center" && "mx-auto text-center",
      )}
    >
      {badge && (
        <p className="text-xs font-mono text-muted mb-3">
          {badge}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
