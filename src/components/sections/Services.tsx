"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  Bot, Phone, Headphones, MessageSquare, Users, CalendarCheck,
  MessageCircle, Smartphone, Database, Workflow, Target, Globe,
  AppWindow, Layers, Cpu, Settings, LayoutDashboard, Cable,
  Palette, PenTool, Video, Briefcase, Search, TrendingUp,
  Cloud, Lightbulb, Zap, Sparkles, ArrowUpRight,
} from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";

const services = [
  { icon: Bot, title: "AI Automation", desc: "End-to-end AI-powered business process automation" },
  { icon: Phone, title: "AI Voice Agents", desc: "Intelligent voice agents for natural conversations" },
  { icon: Headphones, title: "AI Receptionist", desc: "Automated receptionist handling calls 24/7" },
  { icon: MessageCircle, title: "AI Calling Agent", desc: "Smart outbound calling with AI conversation" },
  { icon: Users, title: "AI Customer Support", desc: "AI-powered customer support automation" },
  { icon: TrendingUp, title: "AI Sales Agent", desc: "Intelligent sales automation and lead conversion" },
  { icon: CalendarCheck, title: "AI Appointment Booking", desc: "Automated scheduling and calendar management" },
  { icon: MessageSquare, title: "AI Chatbots", desc: "Smart conversational chatbots for any platform" },
  { icon: Smartphone, title: "WhatsApp Automation", desc: "Automated WhatsApp marketing and support" },
  { icon: Database, title: "CRM Automation", desc: "End-to-end CRM workflow automation" },
  { icon: Workflow, title: "Business Process Automation", desc: "Streamline complex business operations" },
  { icon: Settings, title: "Workflow Automation", desc: "Automate repetitive tasks and workflows" },
  { icon: Target, title: "Lead Generation Systems", desc: "AI-driven lead generation and qualification" },
  { icon: Globe, title: "Web Development", desc: "Modern, responsive web applications" },
  { icon: AppWindow, title: "Mobile App Development", desc: "Native and cross-platform mobile apps" },
  { icon: Layers, title: "SaaS Development", desc: "Scalable SaaS platform development" },
  { icon: Cpu, title: "Custom AI Solutions", desc: "Tailored AI solutions for your needs" },
  { icon: Database, title: "ERP & CRM Systems", desc: "Enterprise resource planning systems" },
  { icon: LayoutDashboard, title: "Dashboard Development", desc: "Real-time analytics dashboards" },
  { icon: Cable, title: "API Integrations", desc: "Seamless third-party API integrations" },
  { icon: Palette, title: "UI/UX Design", desc: "Beautiful user interfaces and experiences" },
  { icon: PenTool, title: "Graphic Design", desc: "Professional graphic design services" },
  { icon: Video, title: "Video Editing", desc: "Professional video production and editing" },
  { icon: Briefcase, title: "Branding", desc: "Complete brand identity development" },
  { icon: Search, title: "SEO Optimization", desc: "Search engine optimization strategies" },
  { icon: TrendingUp, title: "Digital Marketing", desc: "Data-driven digital marketing campaigns" },
  { icon: Cloud, title: "Cloud Solutions", desc: "Cloud infrastructure and migration" },
  { icon: Lightbulb, title: "AI Consulting", desc: "Expert AI strategy and consulting" },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.02, ease: [0.2, 0.65, 0.3, 0.9] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative p-6 rounded-2xl glass hover:glass-hover transition-colors duration-500 cursor-pointer overflow-hidden"
    >
      {/* Shimmer line on top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        animate={hovered ? { x: ["-100%", "100%"] } : {}}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />

      {/* Background glow on hover */}
      <motion.div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-[60px]"
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.5 }}
        transition={{ duration: 0.4 }}
      />

      {/* Icon */}
      <div className="relative z-10 mb-4">
        <motion.div
          className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/10 flex items-center justify-center"
          animate={hovered ? {
            scale: 1.1,
            borderColor: "rgba(59,130,246,0.4)",
          } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            animate={hovered ? { rotate: [0, -10, 10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <service.icon className="w-6 h-6 text-primary" />
          </motion.div>
        </motion.div>
      </div>

      {/* Content */}
      <h3 className="relative z-10 text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {service.title}
      </h3>
      <p className="relative z-10 text-sm text-muted leading-relaxed">
        {service.desc}
      </p>

      {/* Arrow indicator */}
      <motion.div
        className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={hovered ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.5, rotate: -45 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowUpRight className="w-4 h-4 text-primary" />
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <Section id="services" grid className="bg-background">
      <SectionHeader
        badge="Our Services"
        title="Comprehensive AI Solutions"
        subtitle="From AI voice agents to custom development, we deliver end-to-end digital transformation services powered by cutting-edge artificial intelligence."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 perspective-[1000px]">
        {services.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>
    </Section>
  );
}
