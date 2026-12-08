"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

interface StudioBackgroundProps {
  variant?: "light" | "charcoal";
  interactive?: boolean;
}

/**
 * Refined modern architectural & futuristic precision background:
 * - Soft daylight silk washes (alabaster + LATIO cobalt + metallic silver tint)
 * - Smooth physics-spring cursor light glide
 * - Precision drafting grid + subtle coordinate crosshair markers (+)
 * - Traveling hairline cobalt pulses along grid axes
 * - Slow-orbiting LATIO hexagon & technical compass rings
 */
export function StudioBackground({
  variant = "light",
  interactive = true,
}: StudioBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (!interactive) return;
    const el = containerRef.current?.parentElement;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    const handleLeave = () => {
      mouseX.set(-400);
      mouseY.set(-400);
    };

    el.addEventListener("mousemove", handleMove, { passive: true });
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [interactive, mouseX, mouseY]);

  const lightCursorGlow = useMotionTemplate`radial-gradient(540px circle at ${smoothX}px ${smoothY}px, rgba(0, 87, 255, 0.1), rgba(14, 165, 233, 0.045) 45%, transparent 72%)`;
  const darkCursorGlow = useMotionTemplate`radial-gradient(540px circle at ${smoothX}px ${smoothY}px, rgba(0, 87, 255, 0.18), rgba(96, 165, 250, 0.05) 45%, transparent 72%)`;

  const isLight = variant === "light";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Living Daylight / Precision Atmospheric Washes */}
      {isLight ? (
        <>
          <div className="animate-silk-a absolute -right-24 -top-36 h-[560px] w-[660px] rounded-full bg-[radial-gradient(circle,rgba(0,87,255,0.13)_0%,rgba(14,165,233,0.05)_46%,transparent_72%)] blur-2xl" />
          <div className="animate-silk-b absolute -bottom-36 -left-24 h-[480px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(148,163,184,0.16)_0%,rgba(214,179,132,0.08)_50%,transparent_74%)] blur-2xl" />
          <div
            className="animate-silk-a absolute left-[34%] top-[18%] h-[360px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(0,87,255,0.065)_0%,transparent_70%)] blur-2xl"
            style={{ animationDelay: "-6s" }}
          />
        </>
      ) : (
        <>
          <div className="animate-silk-a absolute -right-24 -top-28 h-[480px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(0,87,255,0.22)_0%,rgba(37,99,235,0.06)_48%,transparent_72%)] blur-3xl" />
          <div className="animate-silk-b absolute -bottom-32 -left-24 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(148,163,184,0.12)_0%,transparent_70%)] blur-3xl" />
        </>
      )}

      {/* 2. Interactive Smooth Cursor Light Glide */}
      {interactive && (
        <motion.div
          style={{ background: isLight ? lightCursorGlow : darkCursorGlow }}
          className="absolute inset-0"
        />
      )}

      {/* 3. Architectural Grid Pattern */}
      <div
        className={`absolute inset-0 ${
          isLight ? "bg-editorial-grid" : "bg-charcoal-grid opacity-90"
        }`}
      />

      {/* 4. Subtle Engineering Fiducial Crosshairs (+) at Key Grid Intersections */}
      {isLight && (
        <svg
          className="absolute inset-0 h-full w-full opacity-35"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="latio-crosshairs"
              width="256"
              height="256"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 59 V 69 M 59 64 H 69"
                stroke="#0057FF"
                strokeWidth="1"
              />
              <path
                d="M 192 187 V 197 M 187 192 H 197"
                stroke="#111317"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#latio-crosshairs)" />
        </svg>
      )}

      {/* 5. Traveling Hairline Drafting Pulses along Grid Tracks */}
      <div
        className={`animate-draft-x absolute left-0 top-[128px] h-px w-60 bg-gradient-to-r from-transparent ${
          isLight ? "via-[#0057FF]/55" : "via-[#60A5FA]/60"
        } to-transparent`}
      />
      <div
        className={`animate-draft-x absolute left-0 top-[384px] h-px w-48 bg-gradient-to-r from-transparent ${
          isLight ? "via-[#111317]/30" : "via-white/30"
        } to-transparent`}
        style={{ animationDelay: "-5s", animationDuration: "13s" }}
      />
      <div
        className={`animate-draft-y absolute left-[192px] top-0 h-48 w-px bg-gradient-to-b from-transparent ${
          isLight ? "via-[#0057FF]/45" : "via-[#3B82F6]/50"
        } to-transparent`}
      />
      <div
        className={`animate-draft-y absolute right-[256px] top-0 h-52 w-px bg-gradient-to-b from-transparent ${
          isLight ? "via-[#0057FF]/35" : "via-white/30"
        } to-transparent`}
        style={{ animationDelay: "-6s", animationDuration: "15s" }}
      />

      {/* 6. Precision LATIO Hexagon & Technical Compass Rings */}
      <svg
        viewBox="0 0 640 640"
        fill="none"
        className={`animate-hex-orbit absolute -right-24 top-1/2 h-[580px] w-[580px] -translate-y-1/2 ${
          isLight ? "opacity-[0.11]" : "opacity-[0.09]"
        }`}
      >
        {/* Outer precision compass ring with degree ticks */}
        <circle
          cx="320"
          cy="320"
          r="296"
          stroke={isLight ? "#0057FF" : "#60A5FA"}
          strokeWidth="1"
          strokeDasharray="3 11"
        />
        <circle
          cx="320"
          cy="320"
          r="254"
          stroke={isLight ? "#111317" : "#FFFFFF"}
          strokeWidth="0.8"
          opacity="0.45"
        />
        {/* LATIO brand hexagonal geometry */}
        <polygon
          points="320,44 559,182 559,458 320,596 81,458 81,182"
          stroke={isLight ? "#0057FF" : "#60A5FA"}
          strokeWidth="1.25"
        />
        <polygon
          points="320,112 500,216 500,424 320,528 140,424 140,216"
          stroke={isLight ? "#111317" : "#FFFFFF"}
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <polygon
          points="320,180 441,250 441,390 320,460 199,390 199,250"
          stroke={isLight ? "#0057FF" : "#60A5FA"}
          strokeWidth="1.2"
        />
        {/* Cardinal axis lines */}
        <line
          x1="320"
          y1="24"
          x2="320"
          y2="616"
          stroke={isLight ? "#111317" : "#FFFFFF"}
          strokeWidth="0.7"
          opacity="0.35"
        />
        <line
          x1="81"
          y1="182"
          x2="559"
          y2="458"
          stroke={isLight ? "#111317" : "#FFFFFF"}
          strokeWidth="0.7"
          opacity="0.35"
        />
        <line
          x1="559"
          y1="182"
          x2="81"
          y2="458"
          stroke={isLight ? "#111317" : "#FFFFFF"}
          strokeWidth="0.7"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}
