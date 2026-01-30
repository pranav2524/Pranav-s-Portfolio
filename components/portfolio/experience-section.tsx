"use client";

import { useRef, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

const experiences = [
  {
    title: "QA Engineer",
    company: "Pardypanda Studio",
    period: "Feb 2025 - Present",
    type: "Current",
    responsibilities: [
      "Performing comprehensive Manual and Automation testing for web and mobile applications",
      "Developing Playwright automation scripts for Electron-based Windows desktop applications",
      "Building Appium automation frameworks for mobile application testing (Android & iOS)",
      "Conducting client demos, bug triage sessions, and sprint coordination meetings",
      "Collaborating with Agile development teams to ensure quality deliverables",
    ],
    technologies: ["Playwright", "Appium", "JavaScript", "Jira", "Postman"],
  },
  {
    title: "QA Engineer",
    company: "Previous Experience",
    period: "1+ Year",
    type: "Previous",
    responsibilities: [
      "Executed comprehensive Manual QA testing across multiple application domains",
      "Developed detailed test cases, test plans, and test documentation",
      "Performed functional, regression, and integration testing",
      "Gradually transitioned from Manual QA to Automation testing",
      "Gained expertise in testing Mobile, Web, and Desktop applications",
    ],
    technologies: ["Manual Testing", "Test Documentation", "Mobile Testing", "Web Testing"],
  },
];

export function ExperienceSection() {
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
    <section ref={sectionRef} id="experience" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className={`text-primary font-mono text-sm tracking-wider mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            03. Experience
          </p>
          <h2
            className={`text-4xl md:text-5xl font-bold text-foreground mb-6 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Where I have Worked
          </h2>
          <div
            className={`w-20 h-1 bg-primary mx-auto transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
          />
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={exp.company}
              className={`glass glass-hover rounded-2xl p-8 group transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    {exp.type === "Current" && (
                      <Badge className="bg-primary/20 text-primary border-0">
                        Current
                      </Badge>
                    )}
                  </div>
                  <p className="text-primary flex items-center gap-1">
                    {exp.company}
                    <ArrowUpRight className="size-4" />
                  </p>
                </div>
                <span className="text-muted-foreground font-mono text-sm shrink-0">{exp.period}</span>
              </div>

              <ul className="space-y-3 mb-6">
                {exp.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-primary mt-2">{">"}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-border/30">
                {exp.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="border-primary/30 text-primary hover:bg-primary/10 transition-colors"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
