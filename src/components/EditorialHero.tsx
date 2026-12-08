"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { StudioBackground } from "./StudioBackground";

const HERO_SLIDES = [
  {
    code: "01",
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
    label: "Dự án Thực tế",
    domain: "Mayy Rooftop · Đà Nẵng",
    href: "/du-an/mayy-rooftop-da-nang",
    title: "Triển khai Truyền thông & Ấn phẩm F&B",
    caption: "Hồ sơ thực hiện bởi đội ngũ sáng tạo & marketing LATIO.",
    image: "/images/projects/mayy-rooftop.jpg",
  },
  {
    code: "04",
    label: "Không gian LATIO",
    domain: "latio.com.vn",
    href: "/he-sinh-thai",
    title: "Hệ sinh thái 6 Mảng Dịch vụ Đồng bộ",
    caption: "Agency, Academy, Event, Tech, Media & Branding dưới một đầu mối.",
    image: "/images/hero-hq.jpg",
  },
];

export function EditorialHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[active];

  return (
    <section className="relative overflow-hidden border-b border-[#E2E4E9] bg-studio-canvas">
      <StudioBackground variant="light" interactive />
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-22 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#555B66]"
            >
              <span className="h-2 w-2 rounded-full bg-[#0057FF]" />
              <span>Công ty TNHH Truyền thông & Công nghệ LATIO</span>
              <span className="hidden text-[#D1D5DB] sm:inline">|</span>
              <span className="hidden items-center gap-1 text-[#111317] sm:inline-flex">
                <MapPin className="h-3.5 w-3.5 text-[#0057FF]" />
                Đà Nẵng
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.62,
                delay: 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#111317] sm:text-5xl lg:text-[58px]"
            >
              Hệ sinh thái đa dịch vụ{" "}
              <span className="text-[#0057FF]">đồng bộ & thực chiến</span> cho
              doanh nghiệp.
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
              Từ mũi nhọn Digital Marketing tại{" "}
              <strong className="font-semibold text-[#111317]">latio.vn</strong>
              , học viện{" "}
              <strong className="font-semibold text-[#111317]">
                LATIO Academy
              </strong>
              , tổ chức sự kiện{" "}
              <strong className="font-semibold text-[#111317]">
                LATIO Event
              </strong>{" "}
              đến Công nghệ, Media và Thiết kế Thương hiệu — tất cả kết nối
              chặt chẽ trong cùng một quy trình chuẩn mực.
            </motion.p>

            {/* Clean Crisp CTAs */}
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#111317] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0057FF]"
              >
                Khám phá 6 mảng dịch vụ
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/du-an"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4D7DF] bg-white px-6 py-3.5 text-sm font-bold text-[#111317] transition-colors hover:border-[#111317]"
              >
                Xem dự án thực tế
              </Link>
            </motion.div>

            {/* Direct Ecosystem Portals Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 border-t border-[#E2E4E9] pt-6"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B7280]">
                Cổng dịch vụ trực thuộc Công ty LATIO
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-[#111317]">
                <a
                  href="https://latio.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0057FF]"
                >
                  latio.vn
                  <ArrowUpRight className="h-4 w-4 text-[#0057FF]" />
                </a>
                <a
                  href="https://latioacademy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0057FF]"
                >
                  latioacademy.com
                  <ArrowUpRight className="h-4 w-4 text-[#0057FF]" />
                </a>
                <Link
                  href="/he-sinh-thai/latio-event"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0057FF]"
                >
                  LATIO Event
                  <ArrowRight className="h-3.5 w-3.5 text-[#6B7280]" />
                </Link>
                <Link
                  href="/he-sinh-thai/latio-tech-ai"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0057FF]"
                >
                  LATIO Tech
                  <ArrowRight className="h-3.5 w-3.5 text-[#6B7280]" />
                </Link>
                <Link
                  href="/he-sinh-thai/latio-media"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0057FF]"
                >
                  LATIO Media
                  <ArrowRight className="h-3.5 w-3.5 text-[#6B7280]" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Studio Showcase Deck */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white shadow-xl shadow-black/[0.04]">
              {/* Framed Visual Area */}
              <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-[#E2E4E9] bg-[#F6F6F3]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.code}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <img
                      src={current.image}
                      alt={current.title}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                  <span className="rounded bg-[#111317] px-2.5 py-1 font-display text-[11px] font-bold text-white">
                    {current.code} / 04
                  </span>
                  <span className="rounded bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#111317] shadow-xs">
                    {current.domain}
                  </span>
                </div>
              </div>

              {/* Caption + Link */}
              <div className="p-5 sm:p-6">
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
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111317] hover:text-[#0057FF]"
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

                {/* Minimal Selector Bar */}
                <div className="mt-5 grid grid-cols-4 gap-2 border-t border-[#F0F1F4] pt-4">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isSelected = idx === active;
                    return (
                      <button
                        key={slide.code}
                        type="button"
                        onClick={() => setActive(idx)}
                        className="group text-left focus:outline-none"
                      >
                        <div className="h-1 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                          <div
                            className={`h-full transition-all duration-300 ${
                              isSelected
                                ? "w-full bg-[#0057FF]"
                                : "w-0 bg-[#111317] group-hover:w-1/2"
                            }`}
                          />
                        </div>
                        <span
                          className={`mt-1.5 block truncate text-[11px] font-bold ${
                            isSelected ? "text-[#111317]" : "text-[#9CA3AF]"
                          }`}
                        >
                          {slide.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
