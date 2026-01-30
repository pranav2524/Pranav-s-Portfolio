"use client";

import { useMousePosition } from "@/hooks/use-parallax";

export function AnimatedBackground() {
  const mousePosition = useMousePosition();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Main gradient orb following mouse */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[100px] transition-transform duration-1000 ease-out"
        style={{
          background: "radial-gradient(circle, oklch(0.75 0.15 180) 0%, transparent 70%)",
          left: mousePosition.x - 300,
          top: mousePosition.y - 300,
        }}
      />

      {/* Static gradient orbs */}
      <div
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-10 blur-[120px] animate-glow"
        style={{
          background: "radial-gradient(circle, oklch(0.75 0.15 180) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-10 blur-[100px] animate-glow animation-delay-600"
        style={{
          background: "radial-gradient(circle, oklch(0.6 0.12 200) 0%, transparent 70%)",
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating particles */}
      <div className="absolute top-20 left-[10%] w-2 h-2 rounded-full bg-primary/30 animate-float" />
      <div className="absolute top-40 right-[15%] w-1.5 h-1.5 rounded-full bg-primary/20 animate-float animation-delay-200" />
      <div className="absolute top-[60%] left-[5%] w-1 h-1 rounded-full bg-primary/40 animate-float animation-delay-400" />
      <div className="absolute top-[70%] right-[10%] w-2 h-2 rounded-full bg-primary/25 animate-float animation-delay-600" />
      <div className="absolute top-[30%] left-[80%] w-1.5 h-1.5 rounded-full bg-primary/30 animate-float animation-delay-800" />
    </div>
  );
}
