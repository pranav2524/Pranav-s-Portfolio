"use client";

import { useRef, useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Started as Manual QA, successfully transitioned into Automation Testing",
  "Expertise in Mobile (Android/iOS), Web, and Electron desktop applications",
  "Strong domain exposure: Medical, Government, Fitness, Social Media",
  "Experienced in client handling, demos, and requirement discussions",
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 md:py-32 relative"
    >
      <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left column - Sticky navigation */}
          <div className="lg:sticky lg:top-32">
            <p
              className={`text-primary font-mono text-sm tracking-wider mb-4 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              01. About Me
            </p>
            <h2
              className={`text-4xl md:text-5xl font-bold text-foreground mb-6 transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Who I Am
            </h2>
            <div
              className={`w-20 h-1 bg-primary transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
              }`}
              style={{ transformOrigin: "left" }}
            />
          </div>

          {/* Right column - Content */}
          <div className="space-y-8">
            <p
              className={`text-muted-foreground text-lg leading-relaxed transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              I am a results-driven{" "}
              <span className="text-foreground font-medium">Quality Assurance Engineer</span>{" "}
              with over 2 years of professional experience in software testing. My journey began with{" "}
              <span className="text-primary">Manual QA</span>, where I developed a strong foundation
              in testing methodologies, test case design, and defect management.
            </p>

            <p
              className={`text-muted-foreground text-lg leading-relaxed transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Over time, I expanded my skill set to include{" "}
              <span className="text-primary">Automation Testing</span>, becoming proficient in tools
              like <span className="text-foreground">Playwright</span> and{" "}
              <span className="text-foreground">Appium</span>. I have worked on{" "}
              <span className="text-primary">15+ live applications</span> spanning diverse industries
              and platforms.
            </p>

            <div
              className={`mt-10 transition-all duration-700 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <h3 className="text-sm font-mono text-primary tracking-wider mb-6 uppercase">
                Key Strengths
              </h3>
              <ul className="space-y-4">
                {highlights.map((highlight, index) => (
                  <li
                    key={highlight}
                    className={`flex items-start gap-4 transition-all duration-500`}
                    style={{ transitionDelay: `${600 + index * 100}ms` }}
                  >
                    <CheckCircle2 className="size-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
