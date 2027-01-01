"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LatioHeroBackground } from "./LatioHeroBackground";
import { ChronoFloor, ChronoGyroscope } from "./ChronoDepth";
import { LatioInfinityRibbon } from "./LatioInfinityRibbon";

const ORBIT_UNITS = [
  {
    code: "01",
    name: "LATIO Agency",
    domain: "latio.vn",
    href: "/he-sinh-thai/latio-agency",
    x: 50,
    y: 4,
  },
  {
    code: "02",
    name: "LATIO Academy",
    domain: "latioacademy.com",
    href: "/he-sinh-thai/latio-academy",
    x: 91,
    y: 22,
  },
  {
    code: "03",
    name: "LATIO Event",
    domain: "Sự kiện",
    href: "/he-sinh-thai/latio-event",
    x: 91,
    y: 78,
  },
  {
    code: "04",
    name: "LATIO Tech",
    domain: "Công nghệ",
    href: "/he-sinh-thai/latio-tech-ai",
    x: 50,
    y: 96,
  },
  {
    code: "05",
    name: "LATIO Media",
    domain: "Sản xuất",
    href: "/he-sinh-thai/latio-media",
    x: 9,
    y: 78,
  },
  {
    code: "06",
    name: "LATIO Branding",
    domain: "Thương hiệu",
    href: "/he-sinh-thai/latio-branding",
    x: 9,
    y: 22,
  },
];

export function EditorialHero() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden bg-[#020510] text-white">
      <LatioHeroBackground />
      <ChronoFloor />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Column - Regal Minimalist Typography */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 text-[0.8125rem] font-semibold uppercase tracking-[0.26em] text-[#F2D591] sm:text-sm"
            >
              <span className="h-px w-10 bg-gradient-to-r from-[#E8C67A] to-transparent" />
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
              className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-white [text-shadow:0_18px_60px_rgba(29,109,255,0.35)] sm:text-6xl lg:text-[2.7rem] xl:text-[3.5rem]"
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
              className="mt-8 max-w-xl text-lg font-normal leading-relaxed text-slate-300/95 sm:text-xl"
            >
              Kết nối Marketing tại{" "}
              <span className="font-medium text-white">latio.vn</span>, Đào tạo,
              Sự kiện, Công nghệ, Media và Thương hiệu trong một dòng chảy đồng
              bộ.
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
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFF5DA] via-[#F2D591] to-[#E2BA63] px-8 py-4 text-base font-bold text-[#091124] shadow-xl shadow-[#E8C67A]/20 transition-all hover:scale-[1.02] hover:brightness-105 hover:shadow-[#E8C67A]/35"
              >
                Khám phá hệ sinh thái
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/du-an"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8C67A]/35 bg-white/[0.04] px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition-all hover:border-[#F2D591] hover:bg-white/[0.08]"
              >
                Dự án thực hiện
                <ArrowUpRight className="h-4 w-4 text-[#F2D591]" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column - Deconstructed LATIO 3D Double Silk Infinity Ribbon inside 3D ChronoGyroscope */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:col-span-6"
          >
            <ChronoGyroscope
              emblem={
                <div className="relative z-10 flex h-48 w-48 items-center justify-center sm:h-60 sm:w-60">
                  <LatioInfinityRibbon />
                </div>
              }
            >
              {/* 6 Luxury Frosted Satellite Nodes with Champagne-Gold Accents */}
              {ORBIT_UNITS.map((unit) => {
                const isHover = hoveredSlug === unit.href;
                return (
                  <Link
                    key={unit.code}
                    href={unit.href}
                    onMouseEnter={() => setHoveredSlug(unit.href)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    style={{ left: `clamp(94px, ${unit.x}%, calc(100% - 94px))`, top: `${unit.y}%` }}
                    className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-2 backdrop-blur-xl sm:px-4 sm:py-2.5 transition-all duration-300 ${
                      isHover
                        ? "scale-105 border-[#F2D591] bg-gradient-to-r from-[#FFF5DA] to-[#F2D591] text-[#091124] shadow-xl shadow-[#E8C67A]/35"
                        : "border-[#F2D591]/25 bg-[#06122E]/85 text-white shadow-lg shadow-black/35 hover:border-[#F2D591]/65"
                    }`}
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isHover ? "text-[#091124]" : "text-[#F2D591]"
                        }`}
                      >
                        {unit.code}
                      </span>
                      <span className="font-display text-sm font-bold tracking-tight">
                        {unit.name}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </ChronoGyroscope>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
