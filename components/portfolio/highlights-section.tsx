"use client";

import { useRef, useEffect, useState } from "react";
import { AppWindow, Globe2, Monitor, Users, Lightbulb } from "lucide-react";

const highlights = [
  {
    icon: AppWindow,
    title: "15+ Live Applications",
    description:
      "Tested and ensured quality for over 15 production applications across multiple domains",
    metric: "15+",
  },
  {
    icon: Globe2,
    title: "Multi-language Expertise",
    description:
      "Experience in testing applications supporting 10+ languages with localization validation",
    metric: "10+",
  },
  {
    icon: Monitor,
    title: "Cross-platform QA",
    description:
      "Proficient in testing Web, Mobile (iOS/Android), and Desktop (Electron) applications",
    metric: "4",
  },
  {
    icon: Users,
    title: "Client-facing Engineer",
    description:
      "Experienced in conducting demos, requirement discussions, and client communications",
    metric: "5+",
  },
  {
    icon: Lightbulb,
    title: "Domain Adaptability",
    description:
      "Quick learner with proven ability to adapt across Medical, Government, Fitness, and Social Media domains",
    metric: "8+",
  },
];

export function HighlightsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="highlights" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className={`text-primary font-mono text-sm tracking-wider mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            05. Highlights
          </p>
          <h2
            className={`text-4xl md:text-5xl font-bold text-foreground mb-6 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Achievements & Impact
          </h2>
          <div
            className={`w-20 h-1 bg-primary mx-auto transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
          />
        </div>

        {/* Highlights Grid - Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className={`glass glass-hover rounded-2xl p-8 group relative overflow-hidden transition-all duration-500 ${
                index === 0 ? "md:col-span-2 lg:col-span-1" : ""
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Background metric */}
              <span className="absolute -right-4 -bottom-4 text-8xl font-bold text-primary/5 select-none">
                {item.metric}
              </span>

              {/* Content */}
              <div className="relative z-10">
                <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="size-7 text-primary" />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`mt-16 text-center transition-all duration-700 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-muted-foreground mb-6">
            Ready to bring quality assurance excellence to your team?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium group"
          >
            Let us connect
            <span className="group-hover:translate-x-1 transition-transform">{">"}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
