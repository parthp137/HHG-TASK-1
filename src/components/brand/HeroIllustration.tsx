"use client";

import { cn } from "@/lib/utils";

interface HeroIllustrationProps {
  className?: string;
}

export function HeroIllustration({ className }: HeroIllustrationProps) {
  return (
    <div className={cn("pointer-events-none select-none overflow-hidden", className)} aria-hidden="true">
      {/* Luxury Dark Emerald Multi-Stop Gradient Base */}
      <div className="fixed inset-0 -z-30 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0b3d2f] via-[#051f18] to-[#020d0a]" />

      {/* Precision Dot Matrix Overlay */}
      <div className="fixed inset-0 -z-25 opacity-[0.12] [background-image:radial-gradient(rgba(244,211,94,0.3)_1px,transparent_1px)] [background-size:12px_12px]" />

      {/* Ambient Mesh Glow Spotlights */}
      <div className="fixed -left-36 top-16 -z-20 h-[500px] w-[500px] rounded-full bg-[#f4d35e]/10 blur-[120px] animate-pulse-glow" />
      <div className="fixed -right-36 top-1/3 -z-20 h-[550px] w-[550px] rounded-full bg-[#e63888]/10 blur-[130px] animate-pulse-glow" style={{ animationDelay: "2.5s" }} />
      <div className="fixed left-1/3 bottom-10 -z-20 h-[450px] w-[450px] rounded-full bg-[#00f5d4]/8 blur-[110px] animate-pulse-glow" style={{ animationDelay: "4s" }} />

      {/* Elegant Curved Geometry Horizon Accent */}
      <svg
        viewBox="0 0 1440 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="fixed bottom-0 left-0 right-0 -z-10 w-full opacity-20"
        preserveAspectRatio="none"
      >
        <path
          d="M0 600 C 360 400, 720 520, 1080 440 C 1260 400, 1380 480, 1440 500 L 1440 600 Z"
          fill="url(#emeraldGradient)"
        />
        <defs>
          <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f4d35e" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#051f18" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
