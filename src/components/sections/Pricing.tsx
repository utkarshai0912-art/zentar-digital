"use client";

import { useRef, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";
import Button from "@/components/ui/Button";

const plans = [
  {
    name: "Starter",
    price: "Custom",
    desc: "Perfect for small businesses getting started with AI automation",
    popular: false,
    features: [
      "1 AI Chatbot",
      "Basic Automation Workflows",
      "Email Integration",
      "Standard Support",
      "Monthly Analytics Report",
      "Up to 1,000 conversations/month",
    ],
  },
  {
    name: "Professional",
    price: "Custom",
    desc: "Ideal for growing businesses seeking comprehensive AI solutions",
    popular: true,
    features: [
      "3 AI Chatbots / Voice Agents",
      "Advanced Automation Workflows",
      "CRM Integration",
      "WhatsApp & Email Automation",
      "Priority Support 24/7",
      "Custom Dashboard",
      "Up to 10,000 conversations/month",
      "API Access",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For large organizations requiring full-scale AI transformation",
    popular: false,
    features: [
      "Unlimited AI Agents",
      "Enterprise-grade Automation",
      "Full System Integration",
      "Custom AI Development",
      "Dedicated Account Manager",
      "SLA Guarantee",
      "Unlimited conversations",
      "White-label Options",
      "On-premise Deployment Available",
    ],
  },
];

function PricingCard({
  plan,
  index,
}: {
  plan: (typeof plans)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D tilt values
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 30 });
  const rotateX = useTransform(springY, [0, 1], [6, -6]);
  const rotateY = useTransform(springX, [0, 1], [-6, 6]);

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

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative glass rounded-2xl p-8 transition-shadow duration-500 ${
        plan.popular
          ? "border-primary/40 shadow-lg shadow-primary/10"
          : ""
      } ${isHovered ? "shadow-xl shadow-primary/20" : ""} ${
        !plan.popular ? "hover:glass-hover" : ""
      }`}
    >
      {/* Background gradient orb that rotates behind the popular card */}
      {plan.popular && (
        <motion.div
          className="absolute -inset-4 rounded-3xl opacity-20 blur-3xl pointer-events-none bg-gradient-to-br from-primary/30 via-accent/10 to-transparent"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Most Popular badge with glow pulse */}
      {plan.popular && (
        <motion.div
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary via-accent to-cyan text-xs font-semibold text-white flex items-center gap-1 z-10"
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(99,102,241,0)",
              "0 0 20px 4px rgba(99,102,241,0.3)",
              "0 0 0 0 rgba(99,102,241,0)",
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles className="w-3 h-3" />
          Most Popular
        </motion.div>
      )}

      <div
        className="mb-6 relative z-[1]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.h3
          className="text-xl font-bold text-foreground mb-1"
          style={{ transform: "translateZ(24px)" }}
        >
          {plan.name}
        </motion.h3>
        <p className="text-sm text-muted mb-4">{plan.desc}</p>
        <div className="flex items-baseline gap-1">
          <motion.span
            className="text-3xl font-bold gradient-text inline-block"
            initial={{ opacity: 0, scale: 0.5, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            style={{ transform: "translateZ(32px)" }}
          >
            {plan.price}
          </motion.span>
          <span className="text-sm text-muted">/quote</span>
        </div>
      </div>

      {/* Animated feature list with staggered checkmarks */}
      <ul className="space-y-3 mb-8 relative z-[1]">
        {plan.features.map((feature, i) => (
          <motion.li
            key={feature}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
            className="flex items-start gap-3 text-sm text-muted"
          >
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.3,
                delay: 0.15 + i * 0.05,
                type: "spring",
                stiffness: 300,
              }}
            >
              <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            </motion.div>
            {feature}
          </motion.li>
        ))}
      </ul>

      {/* CTA Button with animated arrow */}
      <motion.div
        className="relative z-[1]"
        style={{ transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <Button
          variant={plan.popular ? "gradient" : "outline"}
          className="w-full"
          onClick={() => (window.location.href = "#contact")}
        >
          Get Custom Quote
          <motion.span
            className="inline-flex"
            animate={{ x: isHovered ? 4 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.span>
        </Button>
      </motion.div>
    </motion.div>
  );
}

export default function Pricing() {
  return (
    <Section id="pricing" grid className="bg-background">
      <SectionHeader
        badge="Pricing"
        title="Flexible Plans for Every Business"
        subtitle="Choose the perfect plan for your needs. All plans include a free consultation and custom-tailored solutions."
      />

      <div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
        style={{ perspective: 1200 }}
      >
        {plans.map((plan, index) => (
          <PricingCard key={plan.name} plan={plan} index={index} />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-sm text-muted mt-8"
      >
        All plans include a free 30-minute consultation. No credit card required.
      </motion.p>
    </Section>
  );
}
