"use client";

import { Button } from "@/components/ui/button";
import { Download, Mail, ArrowDown, Linkedin, Github } from "lucide-react";
import { useParallax } from "@/hooks/use-parallax";

export function HeroSection() {
  const scrollY = useParallax();

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    const element = document.getElementById("about");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax content */}
      <div
        className="container mx-auto px-6 lg:px-8 max-w-6xl"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Text content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-primary font-mono text-sm tracking-wider opacity-0 animate-slide-up">
                Quality Assurance Engineer
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground opacity-0 animate-slide-up animation-delay-200">
                Pranav Patel
              </h1>
              <p className="text-xl md:text-2xl text-primary font-medium opacity-0 animate-slide-up animation-delay-400">
                Manual & Automation Testing Specialist
              </p>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg opacity-0 animate-slide-up animation-delay-600">
              Detail-oriented QA Engineer with 2+ years of experience ensuring software quality across{" "}
              <span className="text-foreground">Mobile</span>,{" "}
              <span className="text-foreground">Web</span>, and{" "}
              <span className="text-foreground">Desktop</span> applications.
              Specialized in diverse domains including Medical, Government, and Social Media.
            </p>

            <div className="flex flex-wrap gap-4 opacity-0 animate-slide-up animation-delay-800">
              <Button
                size="lg"
                className="group relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90"
                asChild
              >
                <a href="/resume.pdf" download>
                  <span className="relative z-10 flex items-center gap-2">
                    <Download className="size-4" />
                    Download Resume
                  </span>
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToContact}
                className="group border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent"
              >
                <Mail className="mr-2 size-4 group-hover:text-primary transition-colors" />
                Contact Me
              </Button>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-6 pt-4 opacity-0 animate-fade-in animation-delay-800">
              <a
                href="mailto:patelpranav2402@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="size-5" />
              </a>
              <a
                href="https://linkedin.com/in/pranavpatel2402"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-5" />
              </a>
              <a
                href="https://github.com/pranavpatel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="size-5" />
              </a>
            </div>
          </div>

          {/* Right column - Stats/Visual */}
          <div className="hidden lg:block relative">
            <div className="relative">
              {/* Floating stats cards */}
              <div className="glass rounded-2xl p-6 absolute -top-4 -left-4 animate-float z-10">
                <p className="text-4xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Live Projects</p>
              </div>

              <div className="glass rounded-2xl p-6 absolute top-20 right-0 animate-float animation-delay-400">
                <p className="text-4xl font-bold text-primary">2+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>

              <div className="glass rounded-2xl p-6 absolute bottom-10 left-10 animate-float animation-delay-600">
                <p className="text-4xl font-bold text-primary">10+</p>
                <p className="text-sm text-muted-foreground">Languages Tested</p>
              </div>

              {/* Central visual element */}
              <div className="w-72 h-72 mx-auto rounded-full border border-primary/20 flex items-center justify-center">
                <div className="w-56 h-56 rounded-full border border-primary/30 flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-6xl font-bold text-primary font-mono">QA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
        aria-label="Scroll to about section"
      >
        <span className="text-xs font-mono tracking-wider">SCROLL</span>
        <ArrowDown className="size-4 animate-bounce" />
      </button>
    </section>
  );
}
