"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, Compass, MapPin } from "lucide-react";
import { DIVISIONS } from "@/data/ecosystem";
import { LatioHeroBackground } from "./LatioHeroBackground";

const ORBIT_NODES = [
  {
    slug: "latio-agency",
    label: "LATIO Agency",
    sub: "latio.vn",
    dotColor: "#38BDF8",
    // Outer ring positions (percent around 460x460 stage)
    x: 50,
    y: 6,
  },
  {
    slug: "latio-academy",
    label: "LATIO Academy",
    sub: "latioacademy.com",
    dotColor: "#FACC15",
    x: 89,
    y: 28,
  },
  {
    slug: "latio-event",
    label: "LATIO Event",
    sub: "Sự kiện & Activation",
    dotColor: "#34D399",
    x: 88,
    y: 73,
  },
  {
    slug: "latio-tech-ai",
    label: "LATIO Tech & AI",
    sub: "Web & Tự động hóa",
    dotColor: "#818CF8",
    x: 50,
    y: 94,
  },
  {
    slug: "latio-media",
    label: "LATIO Media",
    sub: "TVC & Studio",
    dotColor: "#F472B6",
    x: 12,
    y: 73,
  },
  {
    slug: "latio-branding",
    label: "LATIO Branding",
    sub: "Nhận diện & Thiết kế",
    dotColor: "#FB923C",
    x: 11,
    y: 28,
  },
];

function LiveVietnamClock() {
  const [timeStr, setTimeStr] = useState<string>("--:--:--");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setTimeStr(formatted);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-white tabular-nums">
      <Clock className="h-3 w-3 text-[#41BCFF]" />
      {timeStr} <span className="text-slate-400">GMT+7</span>
    </span>
  );
}

export function EditorialHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ORBIT_NODES.length);
    }, 4400);
    return () => clearInterval(timer);
  }, [paused]);

  const currentNode = ORBIT_NODES[activeIndex];
  const currentDivision =
    DIVISIONS.find((d) => d.slug === currentNode.slug) ?? DIVISIONS[0];

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#030817] text-white">
      <LatioHeroBackground density={64} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-18 pt-9 sm:px-6 sm:pb-24 sm:pt-12 lg:pb-26 lg:pt-14">
        {/* Top Precision Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300">
            <span className="inline-flex items-center gap-2 text-white">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#41BCFF] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#41BCFF]" />
              </span>
              LATIO ECOSYSTEM
            </span>
            <span className="text-white/20">/</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3 w-3 text-[#41BCFF]" />
              ĐÀ NẴNG, VN · 16.05°N 108.20°E
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 font-mono text-[11px] font-medium text-slate-400 sm:inline-flex">
              <Compass className="h-3 w-3 text-[#41BCFF]" />
              06 MẢNG DỊCH VỤ
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <LiveVietnamClock />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Executive Typography Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-100 backdrop-blur-md"
            >
              <span className="rounded-full bg-[#1D6DFF] px-2 py-0.5 text-[10px] font-extrabold text-white">
                LATIO
              </span>
              <span>Công ty TNHH Truyền thông & Công nghệ</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.62,
                delay: 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px]"
            >
              Hệ sinh thái đa dịch vụ{" "}
              <span className="bg-gradient-to-r from-[#41BCFF] via-[#60A5FA] to-[#93C5FD] bg-clip-text text-transparent">
                hiện đại & thực chiến
              </span>{" "}
              cho doanh nghiệp.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Hội tụ mũi nhọn Digital Marketing tại{" "}
              <strong className="font-semibold text-white">latio.vn</strong>,
              học viện{" "}
              <strong className="font-semibold text-white">
                LATIO Academy
              </strong>
              , tổ chức sự kiện{" "}
              <strong className="font-semibold text-white">LATIO Event</strong>{" "}
              cùng Công nghệ, Media và Thương hiệu — vận hành đồng bộ trong một
              hệ thống duy nhất.
            </motion.p>

            {/* Flagship CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.58,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#he-sinh-thai"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1D6DFF] to-[#41BCFF] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1D6DFF]/35 transition-all hover:scale-[1.02] hover:brightness-110"
              >
                Khám phá 6 mảng dịch vụ
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/du-an"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-[#41BCFF]/60 hover:bg-white/12"
              >
                Xem dự án thực tế
              </Link>
            </motion.div>

            {/* Quick Access Portals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 border-t border-white/10 pt-6"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Cổng dịch vụ trực thuộc / Quick Access
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href="https://latio.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#41BCFF]/35 bg-[#1D6DFF]/15 px-3.5 py-1.5 text-xs font-bold text-white transition-all hover:border-[#41BCFF] hover:bg-[#1D6DFF]/30"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#41BCFF]" />
                  latio.vn
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#41BCFF]" />
                </a>
                <a
                  href="https://latioacademy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-bold text-slate-200 transition-all hover:border-[#41BCFF]/60 hover:text-white"
                >
                  latioacademy.com
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#41BCFF]" />
                </a>
                <Link
                  href="/he-sinh-thai/latio-event"
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  LATIO Event
                </Link>
                <Link
                  href="/he-sinh-thai/latio-tech-ai"
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  LATIO Tech
                </Link>
                <Link
                  href="/he-sinh-thai/latio-media"
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  LATIO Media
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Signature LATIO Orbital Ecosystem Stage (Elevated Evolution of latio.vn) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="flex flex-col items-center lg:col-span-6"
          >
            {/* Interactive Orbital Ring Visualization */}
            <div className="relative flex h-[340px] w-full max-w-[490px] items-center justify-center sm:h-[420px]">
              {/* Soft Sapphire Center Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(29,109,255,0.45)_0%,rgba(65,188,255,0.14)_48%,transparent_72%)] blur-2xl"
              />

              {/* Concentric Machined Orbit Rings */}
              <svg
                viewBox="0 0 460 460"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[400px] sm:w-[400px]"
              >
                {/* Outer orbit ring */}
                <circle
                  cx="230"
                  cy="230"
                  r="196"
                  stroke="rgba(148, 197, 255, 0.22)"
                  strokeWidth="1"
                  strokeDasharray="4 7"
                />
                {/* Middle precision orbit ring */}
                <circle
                  cx="230"
                  cy="230"
                  r="142"
                  stroke="rgba(65, 188, 255, 0.28)"
                  strokeWidth="1"
                />
                {/* Inner halo ring */}
                <circle
                  cx="230"
                  cy="230"
                  r="88"
                  stroke="rgba(255, 255, 255, 0.12)"
                  strokeWidth="1"
                  strokeDasharray="2 5"
                />
                {/* Rotating subtle radar arc */}
                <g className="origin-center animate-[spin_28s_linear_infinite]">
                  <path
                    d="M 230 34 A 196 196 0 0 1 398 130"
                    stroke="url(#latioArcGrad)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="398" cy="130" r="3" fill="#41BCFF" />
                </g>
                <defs>
                  <linearGradient
                    id="latioArcGrad"
                    x1="230"
                    y1="34"
                    x2="398"
                    y2="130"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#41BCFF" stopOpacity="0" />
                    <stop offset="100%" stopColor="#41BCFF" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center Official 3D LATIO Hexagon Emblem */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-[#071535]/75 shadow-2xl shadow-[#1D6DFF]/40 backdrop-blur-xl sm:h-34 sm:w-34"
              >
                <img
                  src="/images/latio-logo-mark.png"
                  alt="Biểu tượng Hệ sinh thái LATIO"
                  className="h-20 w-20 object-contain drop-shadow-[0_0_24px_rgba(65,188,255,0.55)] sm:h-24 sm:w-24"
                />
              </motion.div>

              {/* 6 Interactive Frosted-Glass Orbiting Division Nodes */}
              {ORBIT_NODES.map((node, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={node.slug}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                    }}
                    className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1.5 text-left transition-all duration-300 backdrop-blur-xl sm:px-3.5 sm:py-2 ${
                      isSelected
                        ? "scale-105 border-[#41BCFF]/80 bg-[#0B1E4A]/95 shadow-lg shadow-[#1D6DFF]/35"
                        : "border-white/15 bg-[#07132E]/85 hover:border-white/40 hover:bg-[#0B1E4A]/90"
                    }`}
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full shadow-sm"
                        style={{
                          backgroundColor: node.dotColor,
                          boxShadow: `0 0 8px ${node.dotColor}`,
                        }}
                      />
                      <span className="font-display text-[11px] font-bold text-white sm:text-xs">
                        {node.label}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sleek Live Division Readout Dock right below the Orbit */}
            <div className="mt-5 w-full max-w-[490px] rounded-2xl border border-white/12 bg-white/[0.045] p-4 backdrop-blur-xl sm:p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDivision.slug}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#41BCFF]">
                        {currentDivision.code} / 06
                      </span>
                      <span className="text-white/25">•</span>
                      <span className="truncate text-xs font-semibold text-slate-300">
                        {currentDivision.domainLabel}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-sm font-extrabold text-white sm:text-base">
                      {currentDivision.name} — {currentDivision.category}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">
                      {currentDivision.tagline}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/he-sinh-thai/${currentDivision.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#050E24] transition-colors hover:bg-[#E0F2FE]"
                    >
                      Chi tiết
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {currentDivision.externalUrl && (
                      <a
                        href={currentDivision.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 p-2 text-white transition-colors hover:border-[#41BCFF] hover:text-[#41BCFF]"
                        aria-label={`Truy cập ${currentDivision.domainLabel}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
