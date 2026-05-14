"use client";

import { Calendar, Mail } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center min-h-[calc(100vh-73px)] px-6 text-center"
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <p className="animate-fade-up text-sm font-medium tracking-widest uppercase text-accent mb-6">
          Hey, I&apos;m Christopher John
        </p>

        <h1 className="animate-fade-up-delay-1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
          AI-Native Fullstack
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
            &amp; Automation Engineer
          </span>
        </h1>

        <p className="animate-fade-up-delay-2 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
          I build SaaS apps, AI Agents &amp; n8n systems that eliminate
          operational chaos for businesses, professionals, and growing teams.
        </p>

        <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://cal.com/buildveloper"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-semibold hover:opacity-90 transition-all"
          >
            <Calendar size={16} />
            Book a Call
          </a>

          <a
            href="mailto:chris@buildveloper.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-foreground/20 text-foreground text-sm font-semibold hover:bg-foreground/5 transition-all"
          >
            <Mail size={16} />
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </section>
  );
}
