"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Clock, Layers } from "lucide-react";

const highlights = [
  {
    icon: Zap,
    text: "Rapid development with Cursor + Claude + Command Code",
  },
  {
    icon: Shield,
    text: "Production-grade security practices baked into every project",
  },
  {
    icon: Clock,
    text: "Obsessed with building systems that actually save time",
  },
  {
    icon: Layers,
    text: "Background in fullstack development + deep automation",
  },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-24 sm:py-32">
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-16 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 mb-10"
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-lg text-muted leading-relaxed mb-8">
              I&apos;m Christopher John, an AI-Native Fullstack &amp; Automation
              Engineer. I help businesses, professionals, and growing teams
              remove operational chaos with intelligent systems.
            </p>

            <div className="space-y-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                    <item.icon size={12} className="text-accent" />
                  </span>
                  <span className="text-muted-foreground">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/40 via-purple-500/30 to-pink-500/20" />
              <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl sm:text-7xl font-bold text-foreground/20 select-none">
                  CJ
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
