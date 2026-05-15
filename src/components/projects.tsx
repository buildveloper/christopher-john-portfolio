"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    title: "LumenForge",
    description:
      "All-in-one platform for freelancers and small agencies. Combines project management (Kanban), client portal, invoicing & payments, and AI-powered proposal writing & task suggestions (powered by Groq) into one clean, beautiful app.",
    tech: ["Next.js", "TypeScript", "Groq AI", "Tailwind", "Supabase/Turso"],
    link: "https://lumenforge-six.vercel.app/",
    image: "https://lumenforge-six.vercel.app/og-image.png",
    gradient: "from-teal-500/30 via-cyan-500/20 to-emerald-500/20",
  },
  {
    title: "VibeOps",
    description:
      "AI tool that turns messy daily operations described in plain English into clear, step-by-step automated workflows. Helps small business owners convert chaos and manual work into smart automated systems.",
    tech: ["Next.js", "Command Code", "SQLite", "Turso"],
    link: "https://vibeops-two.vercel.app/",
    image: "https://vibeops-two.vercel.app/og-image.png",
    gradient: "from-rose-500/30 via-orange-500/20 to-amber-500/20",
  },
  {
    title: "Vibe Content Studio",
    description:
      "AI-powered content creation app that turns a simple 'vibe' into high-quality posts for LinkedIn, Twitter, blogs, and more.",
    tech: ["Next.js", "Claude", "Supabase", "Tailwind"],
    link: "https://vibe-content-studio.vercel.app/",
    image: "https://vibe-content-studio.vercel.app/og-image.png",
    gradient: "from-indigo-500/30 via-purple-500/20 to-pink-500/20",
  },
  {
    title: "Client Intake to Clio Matter Creation",
    description:
      "Fully automated client onboarding system for law firms using n8n. Validates form data, creates contacts and matters in Clio Manage, and sends confirmation emails with built-in fail-safes.",
    tech: ["n8n", "Clio", "REST API", "Email"],
    link: "https://drive.google.com/file/d/1XTfwAoczt-rKU2fe85DivhqdOpCtkErF/view",
    gradient: "from-emerald-500/25 via-teal-500/20 to-cyan-500/25",
  },
  {
    title: "Lead Capture System",
    description:
      "Collects, qualifies, and organizes inbound prospects in real time — turning website visitors into actionable sales opportunities with zero manual effort.",
    tech: ["n8n", "Webhooks", "CRM", "Email"],
    link: "https://drive.google.com/file/d/1i7ixfa64OYNd94SXGMMgVusX4ZoHbnoS/view",
    gradient: "from-amber-500/25 via-orange-500/20 to-red-500/25",
  },
  {
    title: "Forensic Evidence Intake System",
    description:
      "Secure evidence submission system that maintains a clear chain of custody, ensuring long-term integrity and proof that submitted data remains unchanged.",
    tech: ["n8n", "Security", "File Handling", "Audit Trail"],
    link: "https://drive.google.com/file/d/1XTfwAoczt-rKU2fe85DivhqdOpCtkErF/view",
    gradient: "from-sky-500/25 via-blue-500/20 to-indigo-500/25",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function ProjectImage({
  project,
}: {
  project: (typeof projects)[number];
}) {
  const [error, setError] = useState(false);

  if (project.image && !error) {
    return (
      <>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => setError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent pointer-events-none" />
      </>
    );
  }

  return (
    <>
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-5xl font-bold text-foreground/10 select-none">
          {project.title
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 3)}
        </span>
      </div>
    </>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative px-6 py-24 sm:py-32">
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3"
        >
          Featured Projects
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
          Recent work built with AI-native development
        </motion.p>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -4 }}
              className="group relative rounded-2xl border border-card-border bg-card overflow-hidden"
            >
              <div
                className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br ${project.gradient}`}
              />

              <div className="relative aspect-video overflow-hidden">
                <ProjectImage project={project} />
              </div>

              <div className="relative p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-card-hover text-muted-foreground border border-card-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:opacity-80 transition-colors"
                >
                  View Project
                  <ArrowUpRight
                    size={14}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
