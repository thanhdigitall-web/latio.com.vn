"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { StudioBackground } from "./StudioBackground";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="no-print fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-[#0057FF]"
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = "",
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, rotateX: 14, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      style={{ transformPerspective: 1100, transformOrigin: "50% 100%" }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PageHeroShellProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  rightSlot?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function PageHeroShell({
  eyebrow,
  title,
  description,
  rightSlot,
  children,
  className = "",
}: PageHeroShellProps) {
  return (
    <section
      className={`relative overflow-hidden border-b border-[#E2E4E9] bg-studio-canvas text-[#111317] ${className}`}
    >
      <StudioBackground variant="light" interactive />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        {children ? (
          children
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className={rightSlot ? "lg:col-span-7" : "lg:col-span-9"}>
              {eyebrow && (
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0057FF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0057FF]" />
                  {eyebrow}
                </p>
              )}
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111317] sm:text-5xl lg:text-[3.5rem] xl:text-[3.9rem]">
                {title}
              </h1>
              {description && (
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555B66] sm:text-lg">
                  {description}
                </p>
              )}
            </Reveal>
            {rightSlot && <div className="lg:col-span-5">{rightSlot}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
