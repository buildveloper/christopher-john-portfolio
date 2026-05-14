"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Bot,
  Workflow,
  LayoutDashboard,
  Link2,
  PenTool,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "AI-Powered SaaS & Web Apps",
    description: "Modern, scalable applications with clean UI/UX",
  },
  {
    icon: Bot,
    title: "Custom AI Agents",
    description: "Autonomous agents that handle complex workflows 24/7",
  },
  {
    icon: Workflow,
    title: "n8n & Automation Systems",
    description: "Powerful backend automations and connected workflows",
  },
  {
    icon: LayoutDashboard,
    title: "Internal Tools & Dashboards",
    description: "Custom tools that eliminate manual work for teams",
  },
  {
    icon: Link2,
    title: "Multi-Tool Integrations",
    description:
      "Connecting Zapier, Make, n8n, CRMs, and other platforms",
  },
  {
    icon: PenTool,
    title: "Content & Marketing Systems",
    description: "AI systems like Vibe Content Studio",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

export function Services() {
  return (
    <section id="services" className="relative px-6 py-24 sm:py-32">
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3"
        >
          What I Build
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-16 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-muted-foreground text-lg mb-12"
        >
          Practical systems that reduce friction and accelerate growth
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.2 },
              }}
              className="group relative p-6 rounded-2xl border border-card-border bg-card hover:bg-card-hover transition-colors"
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5 dark:from-indigo-500/10 dark:via-transparent dark:to-purple-500/10" />

              <div className="relative z-10">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <service.icon size={20} className="text-accent" />
                </div>

                <h3 className="text-base font-semibold text-foreground mb-2">
                  {service.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
