"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";
import { useState, useRef } from "react";

const testimonials = [
  {
    name: "Marcus Chen",
    role: "CEO",
    company: "TechVentures Inc.",
    content: "ZENTAR DIGITAL transformed our customer service operations. Their AI voice agent handles 70% of our incoming calls, and our satisfaction scores have never been higher.",
    rating: 5,
    initials: "MC",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Sarah Mitchell",
    role: "Operations Director",
    company: "DataFlow Solutions",
    content: "The CRM automation they implemented saved us 40+ hours per week. The ROI was immediate and continues to grow. Absolutely transformative for our business.",
    rating: 5,
    initials: "SM",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "James Rodriguez",
    role: "Founder",
    company: "GrowthLab Agency",
    content: "Working with ZENTAR was the best decision we made this year. Their AI chatbot increased our lead conversion by 300% and the support has been exceptional.",
    rating: 5,
    initials: "JR",
    color: "from-amber-500 to-orange-500",
  },
  {
    name: "Emily Thompson",
    role: "CTO",
    company: "CloudBase Technologies",
    content: "The custom AI solution ZENTAR built for us is nothing short of brilliant. Their team understood our complex requirements and delivered beyond expectations.",
    rating: 5,
    initials: "ET",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "David Park",
    role: "VP of Innovation",
    company: "NexGen Enterprises",
    content: "ZENTAR's AI automation platform has become the backbone of our digital transformation. We've seen a 200% increase in operational efficiency.",
    rating: 5,
    initials: "DP",
    color: "from-rose-500 to-pink-500",
  },
  {
    name: "Lisa Anderson",
    role: "Head of Customer Experience",
    company: "OmniTech Solutions",
    content: "The AI receptionist and voice agent system has completely revolutionized how we handle client communications. It feels like we have a whole extra team.",
    rating: 5,
    initials: "LA",
    color: "from-indigo-500 to-violet-500",
  },
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group glass rounded-2xl p-6 hover:glass-hover transition-all duration-500 relative flex-shrink-0 w-[350px] md:w-[400px]"
    >
      <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />

      {/* Animated gradient border on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          padding: "1px",
          background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Rating */}
      <div className="flex gap-1 mb-4 relative z-10">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
          >
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <p className="text-sm text-muted leading-relaxed mb-6 relative z-10">
        &ldquo;{testimonial.content}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 relative z-10">
        <motion.div
          className={`w-11 h-11 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-xs font-bold text-white`}
          whileHover={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {testimonial.initials}
        </motion.div>
        <div>
          <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
          <p className="text-xs text-muted">{testimonial.role}, {testimonial.company}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <Section id="testimonials" grid className="bg-background overflow-hidden">
      <SectionHeader
        badge="Testimonials"
        title="What Our Clients Say"
        subtitle="Hear from businesses that have transformed their operations with ZENTAR DIGITAL's AI solutions."
      />

      {/* Desktop: Auto-scrolling carousel */}
      <div
        className="hidden md:block relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          ref={scrollRef}
          className="flex gap-6"
          animate={isPaused ? {} : { x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...testimonials, ...testimonials].map((testimonial, i) => (
            <TestimonialCard key={i} testimonial={testimonial} index={i} />
          ))}
        </motion.div>
      </div>

      {/* Mobile: Static grid */}
      <div className="md:hidden grid grid-cols-1 gap-6">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
        ))}
      </div>
    </Section>
  );
}
