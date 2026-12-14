"use client";

import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import Section, { SectionHeader } from "@/components/ui/Section";
import Accordion from "@/components/ui/Accordion";

const faqItems = [
  {
    title: "What is AI automation and how can it benefit my business?",
    content: "AI automation uses artificial intelligence to automate repetitive tasks, streamline operations, and enhance decision-making. Benefits include reduced operational costs, improved efficiency, 24/7 availability, better customer experiences, and data-driven insights that help your business grow faster.",
  },
  {
    title: "How long does it take to implement an AI solution?",
    content: "Implementation timelines vary based on complexity. Simple chatbot solutions can be deployed within 1-2 weeks, while comprehensive automation systems typically take 4-8 weeks. We provide a detailed timeline during our initial consultation and work in agile sprints to deliver value quickly.",
  },
  {
    title: "Do I need technical expertise to use your AI solutions?",
    content: "Not at all! Our AI solutions are designed with user-friendly interfaces and require no technical expertise. We provide comprehensive training for your team and ongoing support. Our team handles all the technical aspects, from setup to maintenance.",
  },
  {
    title: "How do you ensure data security and privacy?",
    content: "Security is our top priority. We implement enterprise-grade encryption, secure data storage, regular security audits, and comply with industry standards including GDPR, CCPA, and SOC 2. Your data is encrypted both in transit and at rest, and we never share your information with third parties.",
  },
  {
    title: "Can your AI solutions integrate with our existing tools?",
    content: "Yes! Our solutions are built with API-first architecture and integrate seamlessly with popular platforms including Salesforce, HubSpot, Shopify, WordPress, Slack, Teams, and hundreds more. Our team will ensure smooth integration with your existing tech stack.",
  },
  {
    title: "What kind of support do you provide after deployment?",
    content: "We offer 24/7 technical support, regular system updates, performance monitoring, and continuous optimization. Our team proactively monitors your AI systems to ensure peak performance and provides monthly reports with insights and recommendations.",
  },
  {
    title: "How much does AI automation cost?",
    content: "Our pricing is tailored to each client's specific needs and scale. We offer flexible plans starting from our Professional package for small to medium businesses, to Enterprise solutions for large organizations. Contact us for a free consultation and customized quote.",
  },
  {
    title: "What industries do you specialize in?",
    content: "We serve a wide range of industries including healthcare, real estate, education, restaurants, hotels, finance, retail, e-commerce, manufacturing, logistics, travel, and more. Our solutions are customizable to meet the unique needs of any industry.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function FAQ() {
  return (
    <Section id="faq" className="bg-surface/50 relative overflow-hidden">
      {/* Subtle background grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <SectionHeader
        badge="FAQ"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our AI automation services."
      />

      {/* Animated icon next to header */}
      <motion.div
        className="flex justify-center -mt-2 mb-8"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <motion.div
          animate={{
            rotate: [0, 10, -10, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut",
          }}
        >
          <HelpCircle className="w-8 h-8 text-primary/40" />
        </motion.div>
      </motion.div>

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {faqItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="mb-3"
            >
              <Accordion items={[item]} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
