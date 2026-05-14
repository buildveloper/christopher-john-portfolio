"use client";

import { X, Briefcase, Code2, Mail, ExternalLink } from "lucide-react";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#work" },
  { label: "Tech Stack", href: "#tech-stack" },
];

const socialLinks = [
  { icon: X, label: "X / Twitter", href: "https://twitter.com/shigusna" },
  { icon: Briefcase, label: "LinkedIn", href: "https://linkedin.com/in/buildveloper" },
  { icon: Code2, label: "GitHub", href: "https://github.com/buildveloper" },
  { icon: Mail, label: "Email", href: "mailto:buildveloper@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-card-border bg-card backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          <div>
            <a
              href="#home"
              className="inline-block text-xl font-bold tracking-tight text-foreground hover:text-accent transition-colors mb-3"
            >
              Christopher John
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              AI-Native Fullstack &amp; Automation Engineer
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Connect</h4>
            <ul className="space-y-2.5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <link.icon
                      size={14}
                      className="text-muted-foreground group-hover:text-accent transition-colors"
                    />
                    {link.label}
                    <ExternalLink
                      size={10}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground/40"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>&copy; 2026 Christopher John. All rights reserved.</p>
          <p>
            Built with{" "}
            <span className="text-accent">Next.js</span> +{" "}
            <span className="text-accent">AI</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
