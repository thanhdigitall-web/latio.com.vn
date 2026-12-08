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
    <section className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden bg-[#020510] text-white">
      <LatioHeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Regal Minimalist Typography */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F2D591]"
            >
              <span className="h-px w-6 bg-gradient-to-r from-[#E8C67A] to-transparent" />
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
              className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-[58px]"
            >
              Hệ sinh thái dịch vụ
              <br />
              <span className="bg-gradient-to-r from-[#FFF4D6] via-[#E8C67A] to-[#7DD3FC] bg-clip-text text-transparent">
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
              className="mt-7 max-w-lg text-base font-normal leading-relaxed text-slate-300/95 sm:text-lg"
            >
              Kết nối Marketing tại{" "}
              <span className="font-medium text-white">latio.vn</span>, Đào tạo,
              Sự kiện, Công nghệ, Media và Thương hiệu trong một tầm nhìn thống
              nhất.
            </motion.p>

            {/* Luxury Metallic CTAs */}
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
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFF5DA] via-[#F2D591] to-[#E2BA63] px-7 py-3.5 text-sm font-bold text-[#091124] shadow-xl shadow-[#E8C67A]/20 transition-all hover:scale-[1.02] hover:brightness-105 hover:shadow-[#E8C67A]/35"
              >
                Khám phá hệ sinh thái
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/du-an"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8C67A]/35 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#F2D591] hover:bg-white/[0.08]"
              >
                Dự án thực hiện
                <ArrowUpRight className="h-4 w-4 text-[#F2D591]" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column — Monumental 3D LATIO Monolith + Champagne-Gold & Sapphire Orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:col-span-6"
          >
            <div className="relative flex h-[360px] w-full max-w-[520px] items-center justify-center sm:h-[460px]">
              {/* Regal Sapphire + Soft Champagne Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-76 w-76 rounded-full bg-[radial-gradient(circle,rgba(29,109,255,0.42)_0%,rgba(232,198,122,0.16)_46%,transparent_72%)] blur-2xl"
              />

              {/* Haute-Horlogerie Concentric Gold & Platinum Orbit Rings */}
              <svg
                viewBox="0 0 480 480"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]"
              >
                {/* Outer platinum-gold ring */}
                <circle
                  cx="240"
                  cy="240"
                  r="208"
                  stroke="rgba(242, 213, 145, 0.22)"
                  strokeWidth="1"
                />
                {/* Middle fine starlight ring */}
                <circle
                  cx="240"
                  cy="240"
                  r="156"
                  stroke="rgba(125, 211, 252, 0.24)"
                  strokeWidth="1"
                  strokeDasharray="2 7"
                />
                {/* Inner jewel bezel ring */}
                <circle
                  cx="240"
                  cy="240"
                  r="106"
                  stroke="rgba(242, 213, 145, 0.3)"
                  strokeWidth="1"
                />

                {/* Clockwise Champagne-Gold Comet Arc */}
                <g className="origin-center animate-[spin_22s_linear_infinite]">
                  <path
                    d="M 240 32 A 208 208 0 0 1 428 152"
                    stroke="url(#goldComet)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="428" cy="152" r="3.2" fill="#FFF3CF" />
                </g>

                {/* Counter-clockwise Sapphire-Platinum Comet Arc */}
                <g className="origin-center animate-[spin_30s_linear_infinite_reverse]">
                  <path
                    d="M 240 396 A 156 156 0 0 1 92 288"
                    stroke="url(#sapphireComet)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle cx="92" cy="288" r="2.6" fill="#BAE6FD" />
                </g>

                <defs>
                  <linearGradient
                    id="goldComet"
                    x1="240"
                    y1="32"
                    x2="428"
                    y2="152"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#E8C67A" stopOpacity="0" />
                    <stop offset="65%" stopColor="#F2D591" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#FFF7E2" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient
                    id="sapphireComet"
                    x1="240"
                    y1="396"
                    x2="92"
                    y2="288"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                    <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.95" />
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
                className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full border border-[#F2D591]/30 bg-gradient-to-b from-white/[0.08] to-[#061436]/80 shadow-2xl shadow-[#1D6DFF]/40 backdrop-blur-xl sm:h-44 sm:w-44"
              >
                <img
                  src="/images/latio-logo-mark.png"
                  alt="Biểu tượng Công ty LATIO"
                  className="h-26 w-26 object-contain drop-shadow-[0_12px_32px_rgba(65,188,255,0.55)] sm:h-32 sm:w-32"
                />
              </motion.div>

              {/* 6 Luxury Frosted Satellite Nodes with Champagne-Gold Accents */}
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
                        ? "scale-105 border-[#F2D591] bg-gradient-to-r from-[#FFF5DA] to-[#F2D591] text-[#091124] shadow-xl shadow-[#E8C67A]/35"
                        : "border-[#F2D591]/25 bg-[#06122E]/85 text-white shadow-lg shadow-black/30 hover:border-[#F2D591]/65"
                    }`}
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <span
                        className={`font-mono text-[10px] font-bold ${
                          isHover ? "text-[#091124]" : "text-[#F2D591]"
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
