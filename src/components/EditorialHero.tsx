"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, Compass, MapPin } from "lucide-react";
import { StudioBackground } from "./StudioBackground";

const HERO_SLIDES = [
  {
    code: "01",
    tag: "DIGITAL & GROWTH",
    label: "LATIO Agency",
    domain: "latio.vn",
    externalUrl: "https://latio.vn",
    href: "/he-sinh-thai/latio-agency",
    title: "Phòng Marketing Thuê Ngoài & Tăng trưởng Số",
    caption: "Quản trị đa kênh, Performance Ads & SEO/GEO thực chiến.",
    image: "/images/unit-agency.jpg",
  },
  {
    code: "02",
    tag: "TRAINING LAB",
    label: "LATIO Academy",
    domain: "latioacademy.com",
    externalUrl: "https://latioacademy.com",
    href: "/he-sinh-thai/latio-academy",
    title: "Đào tạo Thực chiến Marketing, Thiết kế & Công nghệ",
    caption: "Chương trình đào tạo cá nhân và In-house cho doanh nghiệp.",
    image: "/images/unit-academy.jpg",
  },
  {
    code: "03",
    tag: "SELECTED WORK",
    label: "Dự án Thực tế",
    domain: "Mayy Rooftop · Đà Nẵng",
    href: "/du-an/mayy-rooftop-da-nang",
    title: "Triển khai Truyền thông & Ấn phẩm F&B",
    caption: "Hồ sơ thực hiện bởi đội ngũ sáng tạo & marketing LATIO.",
    image: "/images/projects/mayy-rooftop.jpg",
  },
  {
    code: "04",
    tag: "TECH & ECOSYSTEM",
    label: "Hệ sinh thái LATIO",
    domain: "latio.com.vn",
    href: "/he-sinh-thai",
    title: "6 Mảng Dịch vụ Đồng bộ Dưới Một Đầu mối",
    caption: "Agency, Academy, Event, Tech, Media & Branding kết nối liền mạch.",
    image: "/images/hero-hq.jpg",
  },
];

const SLIDE_DURATION_MS = 5200;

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
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#111317] tabular-nums">
      <Clock className="h-3 w-3 text-[#0057FF]" />
      {timeStr} <span className="text-[#6B7280]">GMT+7</span>
    </span>
  );
}

export function EditorialHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Tactile subtle 3D tilt for the right modern display stage
  const cardRef = useRef<HTMLDivElement>(null);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 180,
    damping: 22,
  });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    normX.set((e.clientX - rect.left) / rect.width - 0.5);
    normY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardMouseLeave = () => {
    normX.set(0);
    normY.set(0);
    setPaused(false);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[active];

  return (
    <section className="relative overflow-hidden border-b border-[#E2E4E9] bg-studio-canvas">
      <StudioBackground variant="light" interactive />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-22 sm:pt-14 lg:pb-24 lg:pt-16">
        {/* Precision Modern Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E4E9]/90 pb-4"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#555B66]">
            <span className="inline-flex items-center gap-2 text-[#111317]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0057FF] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0057FF]" />
              </span>
              LATIO ECOSYSTEM
            </span>
            <span className="text-[#CBD5E1]">/</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-[#0057FF]" />
              ĐÀ NẴNG, VN · 16.05°N 108.20°E
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 font-mono text-[11px] font-medium text-[#6B7280] sm:inline-flex">
              <Compass className="h-3 w-3 text-[#0057FF]" />
              06 MẢNG DỊCH VỤ
            </span>
            <span className="hidden h-3 w-px bg-[#D8DBE2] sm:inline-block" />
            <LiveVietnamClock />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial + Tech Precision Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8DBE2] bg-white/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#111317] backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0057FF]" />
              Công ty TNHH Truyền thông & Công nghệ LATIO
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.62,
                delay: 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.07] tracking-[-0.035em] text-[#111317] sm:text-5xl lg:text-[58px]"
            >
              Hệ sinh thái đa dịch vụ{" "}
              <span className="text-[#0057FF]">hiện đại & thực chiến</span> cho
              tăng trưởng bền vững.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#555B66] sm:text-lg"
            >
              Kết nối tư duy sáng tạo và nền tảng công nghệ mới xuyên suốt{" "}
              <strong className="font-semibold text-[#111317]">latio.vn</strong>
              ,{" "}
              <strong className="font-semibold text-[#111317]">
                LATIO Academy
              </strong>
              ,{" "}
              <strong className="font-semibold text-[#111317]">
                LATIO Event
              </strong>{" "}
              cùng các bộ phận Công nghệ, Media và Thiết kế Thương hiệu — đồng
              hành trọn vẹn cùng doanh nghiệp trong kỷ nguyên số.
            </motion.p>

            {/* Precision CTAs */}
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
                className="group inline-flex items-center gap-2 rounded-lg bg-[#111317] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0057FF] hover:shadow-lg hover:shadow-[#0057FF]/20"
              >
                Khám phá 6 mảng dịch vụ
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/du-an"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4D7DF] bg-white/90 px-6 py-3.5 text-sm font-bold text-[#111317] backdrop-blur-sm transition-colors hover:border-[#111317] hover:bg-white"
              >
                Xem dự án thực tế
              </Link>
            </motion.div>

            {/* Modular Ecosystem Portals Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 border-t border-[#E2E4E9] pt-6"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B7280]">
                Cổng dịch vụ trực thuộc / Quick Access
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href="https://latio.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8DBE2] bg-white/90 px-3 py-1.5 text-xs font-bold text-[#111317] transition-all hover:border-[#0057FF] hover:text-[#0057FF]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0057FF]" />
                  latio.vn
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#0057FF]" />
                </a>
                <a
                  href="https://latioacademy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8DBE2] bg-white/90 px-3 py-1.5 text-xs font-bold text-[#111317] transition-all hover:border-[#0057FF] hover:text-[#0057FF]"
                >
                  latioacademy.com
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#0057FF]" />
                </a>
                <Link
                  href="/he-sinh-thai/latio-event"
                  className="inline-flex items-center gap-1 rounded-lg border border-transparent bg-black/[0.04] px-3 py-1.5 text-xs font-bold text-[#111317] transition-colors hover:border-[#D8DBE2] hover:bg-white hover:text-[#0057FF]"
                >
                  LATIO Event
                </Link>
                <Link
                  href="/he-sinh-thai/latio-tech-ai"
                  className="inline-flex items-center gap-1 rounded-lg border border-transparent bg-black/[0.04] px-3 py-1.5 text-xs font-bold text-[#111317] transition-colors hover:border-[#D8DBE2] hover:bg-white hover:text-[#0057FF]"
                >
                  LATIO Tech
                </Link>
                <Link
                  href="/he-sinh-thai/latio-media"
                  className="inline-flex items-center gap-1 rounded-lg border border-transparent bg-black/[0.04] px-3 py-1.5 text-xs font-bold text-[#111317] transition-colors hover:border-[#D8DBE2] hover:bg-white hover:text-[#0057FF]"
                >
                  LATIO Media
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Modern Precision 3D-Tilt Glass Display Stage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
            style={{ perspective: 1100 }}
          >
            <motion.div
              ref={cardRef}
              onMouseEnter={() => setPaused(true)}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative rounded-2xl border border-[#D8DBE2]/90 bg-white/85 p-2 shadow-2xl shadow-black/[0.06] backdrop-blur-xl"
            >
              {/* Subtle Engineering Corner Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-1.5 -top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#0057FF]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#0057FF]"
              />

              {/* Top Display Status Bar */}
              <div className="flex items-center justify-between px-3 pb-2 pt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
                <span className="inline-flex items-center gap-1.5 text-[#111317]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0057FF]" />
                  {current.tag}
                </span>
                <span>UNIT {current.code} / 04</span>
              </div>

              {/* Framed Visual Screen */}
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-[#E2E4E9] bg-[#F6F6F3]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.code}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <img
                      src={current.image}
                      alt={current.title}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Crisp Frosted Domain Chip */}
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <span className="rounded-md border border-white/40 bg-[#111317]/80 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-md">
                    {current.domain}
                  </span>
                </div>
              </div>

              {/* Info & Controls */}
              <div className="p-4 sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.code}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                      {current.label}
                    </p>
                    <h2 className="mt-1.5 font-display text-lg font-extrabold text-[#111317]">
                      {current.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#555B66]">
                      {current.caption}
                    </p>
                    <div className="mt-4 flex items-center gap-4">
                      <Link
                        href={current.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111317] transition-colors hover:text-[#0057FF]"
                      >
                        Xem chi tiết
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {current.externalUrl && (
                        <a
                          href={current.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0057FF] hover:underline"
                        >
                          Mở {current.domain}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Animated Live Progress Selector */}
                <div className="mt-5 grid grid-cols-4 gap-2 border-t border-[#ECEEF2] pt-4">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isSelected = idx === active;
                    return (
                      <button
                        key={slide.code}
                        type="button"
                        onClick={() => setActive(idx)}
                        className="group text-left focus:outline-none"
                      >
                        <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                          {isSelected ? (
                            <motion.div
                              key={`${active}-${paused}`}
                              initial={{ width: "0%" }}
                              animate={{ width: paused ? "100%" : "100%" }}
                              transition={{
                                duration: paused ? 0.2 : SLIDE_DURATION_MS / 1000,
                                ease: "linear",
                              }}
                              className="h-full bg-[#0057FF]"
                            />
                          ) : (
                            <div className="h-full w-0 bg-[#111317] transition-all duration-300 group-hover:w-1/2" />
                          )}
                        </div>
                        <span
                          className={`mt-1.5 block truncate text-[11px] font-bold transition-colors ${
                            isSelected
                              ? "text-[#111317]"
                              : "text-[#9CA3AF] group-hover:text-[#555B66]"
                          }`}
                        >
                          {slide.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
