"use client";

import React from "react";

interface LatioInfinityRibbonProps {
  className?: string;
}

/**
 * Clean, crisp official 3D LATIO hexagon emblem with a refined sapphire ambient aura.
 */
export function LatioInfinityRibbon({
  className = "",
}: LatioInfinityRibbonProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center ${className}`}
      aria-label="Biểu tượng Công ty LATIO"
    >
      {/* Soft sapphire ambient halo behind logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(65,188,255,0.32)_0%,rgba(29,109,255,0.14)_48%,transparent_75%)] blur-2xl sm:h-64 sm:w-64"
      />

      {/* Crisp static larger official 3D LATIO logo */}
      <img
        src="/images/latio-logo-mark.png"
        alt="Logo Công ty LATIO"
        loading="eager"
        decoding="async"
        className="relative z-10 h-40 w-40 object-contain drop-shadow-[0_14px_34px_rgba(65,188,255,0.52)] sm:h-52 sm:w-52"
      />
    </div>
  );
}
