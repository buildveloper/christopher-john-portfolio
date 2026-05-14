"use client";

import { motion } from "framer-motion";
import { Workflow, Brain, Globe, Database, Cloud } from "lucide-react";

const categories = [
  {
    icon: Workflow,
    title: "Automation & Orchestration",
    tags: ["n8n", "Make", "Zapier"],
  },
  {
    icon: Brain,
    title: "AI Development",
    tags: ["Claude (Anthropic)", "Cursor", "Command Code", "Antigravity"],
  },
  {
    icon: Globe,
    title: "Frontend & Fullstack",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    icon: Database,
    title: "Backend & Scripting",
    tags: ["Python", "Supabase", "PostgreSQL"],
  },
  {
    icon: Cloud,
    title: "Deployment & Others",
    tags: ["Vercel", "LangChain"],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function TechStack() {
  return (
    <section id="tech-stack" className="relative px-6 py-24 sm:py-32">
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3"
        >
          Tech Stack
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
          Tools and technologies I use to build fast and securely
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
              className="p-5 sm:p-6 rounded-2xl border border-card-border bg-card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                  <cat.icon size={18} className="text-accent" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    whileHover={{ scale: 1.06 }}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-card-hover text-muted-foreground border border-card-border hover:text-foreground hover:border-accent/30 hover:bg-accent/10 transition-colors cursor-default"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
