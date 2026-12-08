"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

interface StudioBackgroundProps {
  variant?: "light" | "charcoal";
  interactive?: boolean;
}

/**
 * Refined architectural animated background inspired by LATIO's hexagon brand geometry:
 * - Soft daylight silk washes (warm alabaster + LATIO cobalt + champagne tint)
 * - Subtle interactive cursor light glide (physics spring)
 * - Fine architectural drafting grid pulses
 * - Slow-rotating geometric hexagon contours derived from LATIO's emblem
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

  const lightCursorGlow = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(0, 87, 255, 0.085), rgba(56, 189, 248, 0.035) 45%, transparent 72%)`;
  const darkCursorGlow = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(0, 87, 255, 0.16), rgba(96, 165, 250, 0.05) 45%, transparent 72%)`;

  const isLight = variant === "light";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Living Daylight / Architectural Silk Washes */}
      {isLight ? (
        <>
          <div className="animate-silk-a absolute -right-28 -top-32 h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(0,87,255,0.11)_0%,rgba(59,130,246,0.04)_45%,transparent_72%)] blur-2xl" />
          <div className="animate-silk-b absolute -bottom-36 -left-24 h-[480px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(214,179,132,0.15)_0%,rgba(226,232,240,0.08)_50%,transparent_74%)] blur-2xl" />
          <div
            className="animate-silk-a absolute left-[38%] top-[24%] h-[340px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.07)_0%,transparent_70%)] blur-2xl"
            style={{ animationDelay: "-6s" }}
          />
        </>
      ) : (
        <>
          <div className="animate-silk-a absolute -right-24 -top-28 h-[480px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(0,87,255,0.22)_0%,rgba(37,99,235,0.06)_48%,transparent_72%)] blur-3xl" />
          <div className="animate-silk-b absolute -bottom-32 -left-24 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(148,163,184,0.12)_0%,transparent_70%)] blur-3xl" />
        </>
      )}

      {/* 2. Interactive Smooth Cursor Daylight Glide */}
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

      {/* 4. Traveling Hairline Drafting Pulses along Grid Tracks */}
      <div
        className={`animate-draft-x absolute left-0 top-[192px] h-px w-52 bg-gradient-to-r from-transparent ${
          isLight ? "via-[#0057FF]/45" : "via-[#60A5FA]/55"
        } to-transparent`}
      />
      <div
        className={`animate-draft-x absolute left-0 top-[448px] h-px w-44 bg-gradient-to-r from-transparent ${
          isLight ? "via-[#111317]/25" : "via-white/30"
        } to-transparent`}
        style={{ animationDelay: "-5s", animationDuration: "13s" }}
      />
      <div
        className={`animate-draft-y absolute left-[256px] top-0 h-44 w-px bg-gradient-to-b from-transparent ${
          isLight ? "via-[#0057FF]/35" : "via-[#3B82F6]/50"
        } to-transparent`}
      />
      <div
        className={`animate-draft-y absolute right-[192px] top-0 h-48 w-px bg-gradient-to-b from-transparent ${
          isLight ? "via-[#0057FF]/30" : "via-white/30"
        } to-transparent`}
        style={{ animationDelay: "-6s", animationDuration: "15s" }}
      />

      {/* 5. LATIO Brand-Inspired Rotating Geometric Hexagon Watermark */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className={`animate-hex-orbit absolute -right-28 top-1/2 h-[540px] w-[540px] -translate-y-1/2 ${
          isLight ? "opacity-[0.075]" : "opacity-[0.08]"
        }`}
      >
        <polygon
          points="300,32 532,166 532,434 300,568 68,434 68,166"
          stroke={isLight ? "#0057FF" : "#60A5FA"}
          strokeWidth="1.2"
        />
        <polygon
          points="300,96 476,198 476,402 300,504 124,402 124,198"
          stroke={isLight ? "#111317" : "#FFFFFF"}
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <polygon
          points="300,164 418,232 418,368 300,436 182,368 182,232"
          stroke={isLight ? "#0057FF" : "#60A5FA"}
          strokeWidth="1.2"
        />
        <line
          x1="300"
          y1="32"
          x2="300"
          y2="568"
          stroke={isLight ? "#111317" : "#FFFFFF"}
          strokeWidth="0.7"
          opacity="0.45"
        />
        <line
          x1="68"
          y1="166"
          x2="532"
          y2="434"
          stroke={isLight ? "#111317" : "#FFFFFF"}
          strokeWidth="0.7"
          opacity="0.45"
        />
        <line
          x1="532"
          y1="166"
          x2="68"
          y2="434"
          stroke={isLight ? "#111317" : "#FFFFFF"}
          strokeWidth="0.7"
          opacity="0.45"
        />
      </svg>
    </div>
  );
}
