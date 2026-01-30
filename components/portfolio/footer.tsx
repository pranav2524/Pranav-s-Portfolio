'use client';

import { Mail, Linkedin, Github, ArrowUp } from "lucide-react";

const socialLinks = [
  {
    icon: Mail,
    href: "mailto:patelpranav2402@gmail.com",
    label: "Email",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/pranavpatel2402",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/pranavpatel",
    label: "GitHub",
  },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-border/30">
      <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              Designed & Built by{" "}
              <span className="text-primary font-medium">Pranav Patel</span>
            </p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                className="size-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                aria-label={link.label}
              >
                <link.icon className="size-5" />
              </a>
            ))}
            
            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="size-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all ml-2"
              aria-label="Back to top"
            >
              <ArrowUp className="size-5" />
            </button>
          </div>
        </div>

        {/* Built with */}
        <div className="mt-8 pt-6 border-t border-border/20 text-center">
          <p className="text-xs text-muted-foreground/50 font-mono">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
