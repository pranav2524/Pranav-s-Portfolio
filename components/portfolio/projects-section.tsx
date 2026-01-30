"use client";

import { useRef, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Smartphone,
  Globe,
  Monitor,
  Heart,
  Building2,
  Dumbbell,
  Users,
  ShoppingBag,
  Gamepad2,
  MessageCircle,
} from "lucide-react";

const domainIcons: Record<string, typeof Smartphone> = {
  Medical: Heart,
  "Social / Dating": Users,
  "Social Media": MessageCircle,
  Government: Building2,
  Fitness: Dumbbell,
  "E-commerce": ShoppingBag,
  Design: Globe,
  Entertainment: Gamepad2,
  Community: Users,
  Education: Gamepad2,
  Services: Building2,
};

const projects = [
  {
    name: "Yarrani",
    domain: "Medical",
    platforms: ["iOS", "Android"],
    responsibilities: ["Manual Testing", "Client Interaction"],
    description: "Healthcare application with separate Customer & Provider portals",
    featured: true,
  },
  {
    name: "Al Jalila Foundation",
    domain: "Government",
    platforms: ["iOS", "Android"],
    responsibilities: ["Manual Testing", "Client Interaction"],
    description: "Dubai Government charitable foundation application",
    featured: true,
  },
  {
    name: "Piczio",
    domain: "Social Media",
    platforms: ["iOS", "Android"],
    responsibilities: ["Manual Testing", "Multi-language Testing"],
    description: "Social media platform with Business & Private profile support",
    featured: true,
  },
  {
    name: "Wable",
    domain: "Social / Dating",
    platforms: ["iOS", "Android"],
    responsibilities: ["Manual Testing"],
    description: "Dating application with matching and messaging features",
  },
  {
    name: "Ceragem",
    domain: "Medical",
    platforms: ["iOS", "Android"],
    responsibilities: ["Manual Testing"],
    description: "Healthcare app for Customer & Service Provider management",
  },
  {
    name: "Swipe PT",
    domain: "Fitness",
    platforms: ["iOS", "Android"],
    responsibilities: ["Manual Testing"],
    description: "Fitness platform for Trainer & Customer matching",
  },
  {
    name: "Crazy Discount Code",
    domain: "E-commerce",
    platforms: ["iOS", "Android"],
    responsibilities: ["Manual Testing"],
    description: "Coupons and discount aggregation application",
  },
  {
    name: "Stulink",
    domain: "Social Media",
    platforms: ["iOS", "Android"],
    responsibilities: ["Manual Testing", "Multi-language Testing"],
    description: "Social media platform supporting 10+ languages",
  },
  {
    name: "MYC ODD",
    domain: "Community",
    platforms: ["iOS", "Android"],
    responsibilities: ["Manual Testing"],
    description: "Community and chat-based social application",
  },
  {
    name: "Fashion App",
    domain: "E-commerce",
    platforms: ["iOS", "Android"],
    responsibilities: ["Automation Testing (Appium)"],
    description: "Fashion e-commerce application with automation focus",
  },
];

const platformIcons: Record<string, typeof Smartphone> = {
  iOS: Smartphone,
  Android: Smartphone,
  Web: Globe,
  "Windows (Electron)": Monitor,
};

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section ref={sectionRef} id="projects" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className={`text-primary font-mono text-sm tracking-wider mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            04. Projects
          </p>
          <h2
            className={`text-4xl md:text-5xl font-bold text-foreground mb-6 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Applications I have Tested
          </h2>
          <div
            className={`w-20 h-1 bg-primary mx-auto transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
          />
        </div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredProjects.map((project, index) => {
            const DomainIcon = domainIcons[project.domain] || Globe;
            return (
              <div
                key={project.name}
                className={`glass glass-hover rounded-2xl p-6 group relative overflow-hidden transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Featured badge */}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary/20 text-primary border-0 text-xs">
                    Featured
                  </Badge>
                </div>

                {/* Domain Icon */}
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <DomainIcon className="size-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-primary mb-3">{project.domain}</p>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                {/* Platforms */}
                <div className="flex items-center gap-2 mb-4">
                  {project.platforms.map((platform) => {
                    const PlatformIcon = platformIcons[platform] || Globe;
                    return (
                      <div
                        key={platform}
                        className="flex items-center gap-1 text-xs text-muted-foreground"
                      >
                        <PlatformIcon className="size-3" />
                        {platform}
                      </div>
                    );
                  })}
                </div>

                {/* Responsibilities */}
                <div className="flex flex-wrap gap-1.5">
                  {project.responsibilities.map((resp) => (
                    <Badge
                      key={resp}
                      variant="outline"
                      className="border-primary/30 text-primary/80 text-xs"
                    >
                      {resp}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Other Projects Grid */}
        <div
          className={`transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-lg font-semibold text-foreground mb-6 text-center">
            Other Notable Projects
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherProjects.map((project, index) => {
              const DomainIcon = domainIcons[project.domain] || Globe;
              return (
                <div
                  key={project.name}
                  className={`glass glass-hover rounded-xl p-4 group transition-all duration-300 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${600 + index * 50}ms` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <DomainIcon className="size-4 text-primary shrink-0" />
                    <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                      {project.name}
                    </h4>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{project.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {[
            { label: "Total Projects", value: "15+" },
            { label: "Industries", value: "8+" },
            { label: "Languages Tested", value: "10+" },
            { label: "Platforms", value: "4" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
