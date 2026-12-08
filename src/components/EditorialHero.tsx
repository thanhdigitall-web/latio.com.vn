"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LatioHeroBackground } from "./LatioHeroBackground";

const ORBIT_UNITS = [
  {
    code: "01",
    name: "LATIO Agency",
    domain: "latio.vn",
    href: "/he-sinh-thai/latio-agency",
    x: 50,
    y: 6,
  },
  {
    code: "02",
    name: "LATIO Academy",
    domain: "latioacademy.com",
    href: "/he-sinh-thai/latio-academy",
    x: 91,
    y: 28,
  },
  {
    code: "03",
    name: "LATIO Event",
    domain: "Sự kiện",
    href: "/he-sinh-thai/latio-event",
    x: 91,
    y: 72,
  },
  {
    code: "04",
    name: "LATIO Tech",
    domain: "Công nghệ",
    href: "/he-sinh-thai/latio-tech-ai",
    x: 50,
    y: 94,
  },
  {
    code: "05",
    name: "LATIO Media",
    domain: "Sản xuất",
    href: "/he-sinh-thai/latio-media",
    x: 9,
    y: 72,
  },
  {
    code: "06",
    name: "LATIO Branding",
    domain: "Thương hiệu",
    href: "/he-sinh-thai/latio-branding",
    x: 9,
    y: 28,
  },
];

export function EditorialHero() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden bg-[#020612] text-white">
      <LatioHeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Pure Luxury Minimalism (Zero Clutter) */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#7DD3FC]"
            >
              Công ty TNHH Truyền thông & Công nghệ LATIO
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[62px]"
            >
              Hệ sinh thái dịch vụ{" "}
              <span className="bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#93C5FD] bg-clip-text text-transparent">
                chuẩn mực & khác biệt.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.68,
                delay: 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-7 max-w-lg text-base font-normal leading-relaxed text-slate-300/90 sm:text-lg"
            >
              Kết nối Marketing tại <span className="text-white">latio.vn</span>
              , Đào tạo, Sự kiện, Công nghệ, Media và Thương hiệu trong một tầm
              nhìn thống nhất.
            </motion.p>

            {/* Just 2 Sculptural Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.64,
                delay: 0.24,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#he-sinh-thai"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#050C1F] shadow-xl shadow-black/25 transition-all hover:bg-[#E0F2FE]"
              >
                Khám phá hệ sinh thái
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/du-an"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/[0.06]"
              >
                Dự án thực hiện
                <ArrowUpRight className="h-4 w-4 text-[#7DD3FC]" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column — Monumental 3D LATIO Emblem + Monochrome Luxury Orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:col-span-6"
          >
            <div className="relative flex h-[360px] w-full max-w-[520px] items-center justify-center sm:h-[460px]">
              {/* Deep Sculptural Halo behind Official Emblem */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(29,109,255,0.42)_0%,rgba(65,188,255,0.12)_48%,transparent_72%)] blur-2xl"
              />

              {/* Swiss-Timepiece Concentric Precision Rings */}
              <svg
                viewBox="0 0 480 480"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]"
              >
                <circle
                  cx="240"
                  cy="240"
                  r="208"
                  stroke="rgba(255, 255, 255, 0.12)"
                  strokeWidth="1"
                />
                <circle
                  cx="240"
                  cy="240"
                  r="156"
                  stroke="rgba(125, 211, 252, 0.18)"
                  strokeWidth="1"
                  strokeDasharray="2 8"
                />
                <circle
                  cx="240"
                  cy="240"
                  r="106"
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth="1"
                />
                {/* Slow graceful luminous meridian arc */}
                <g className="origin-center animate-[spin_36s_linear_infinite]">
                  <path
                    d="M 240 32 A 208 208 0 0 1 420 136"
                    stroke="url(#prestigeArc)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </g>
                <defs>
                  <linearGradient
                    id="prestigeArc"
                    x1="240"
                    y1="32"
                    x2="420"
                    y2="136"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0" />
                    <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.85" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Monumental Floating 3D LATIO Hexagon Emblem */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] shadow-2xl shadow-[#1D6DFF]/35 backdrop-blur-xl sm:h-44 sm:w-44"
              >
                <img
                  src="/images/latio-logo-mark.png"
                  alt="Biểu tượng Công ty LATIO"
                  className="h-26 w-26 object-contain drop-shadow-[0_12px_32px_rgba(29,109,255,0.6)] sm:h-32 sm:w-32"
                />
              </motion.div>

              {/* 6 Monochrome Frosted Luxury Satellite Nodes (Direct Click to Service) */}
              {ORBIT_UNITS.map((unit) => {
                const isHover = hoveredSlug === unit.href;
                return (
                  <Link
                    key={unit.code}
                    href={unit.href}
                    onMouseEnter={() => setHoveredSlug(unit.href)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    style={{ left: `${unit.x}%`, top: `${unit.y}%` }}
                    className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border px-3.5 py-2 backdrop-blur-xl transition-all duration-300 ${
                      isHover
                        ? "scale-105 border-[#7DD3FC]/80 bg-white text-[#050C1F] shadow-xl shadow-[#1D6DFF]/30"
                        : "border-white/15 bg-[#051029]/80 text-white hover:border-white/40"
                    }`}
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <span
                        className={`font-mono text-[10px] font-bold ${
                          isHover ? "text-[#0057FF]" : "text-[#7DD3FC]"
                        }`}
                      >
                        {unit.code}
                      </span>
                      <span className="font-display text-xs font-bold tracking-tight">
                        {unit.name}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
