import React from "react";

interface LatioLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function LatioLogo({
  variant = "dark",
  className = "",
}: LatioLogoProps) {
  const isLightText = variant === "light";

  return (
    <div className={`group inline-flex items-center gap-3 select-none ${className}`}>
      <img
                  loading="eager"
                  decoding="async"
        src="/images/latio-logo-mark.png"
        alt="Logo Công ty LATIO"
        className="h-9 w-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-extrabold tracking-[-0.03em] ${
            isLightText ? "text-white" : "text-[#111317]"
          }`}
        >
          LATIO
        </span>
        <span
          className={`mt-0.5 text-xs font-semibold uppercase tracking-[0.18em] ${
            isLightText ? "text-neutral-400" : "text-[#6B7280]"
          }`}
        >
          latio.com.vn
        </span>
      </div>
    </div>
  );
}
