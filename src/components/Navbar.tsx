"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
  Phone,
  ArrowRight,
} from "lucide-react";
import { DIVISIONS } from "@/data/ecosystem";
import { COMPANY_INFO } from "@/data/corporate";
import { LatioLogo } from "./LatioLogo";

const NAV_LINKS = [
  { href: "/du-an", label: "Dự án" },
  { href: "/ve-latio", label: "Về Công ty" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/tuyen-dung", label: "Tuyển dụng" },
];

export function Navbar() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E2E4E9] bg-white/95 shadow-xs backdrop-blur-xl"
          : "border-b border-[#E2E4E9] bg-[#F6F6F3]/95 backdrop-blur-md"
      }`}
    >
      {/* Clean Editorial Top Utility Bar */}
      <div className="hidden border-b border-[#E2E4E9]/80 bg-[#111317] text-neutral-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] font-medium tracking-wide">
          <div className="flex items-center gap-5">
            <span className="font-semibold text-white">
              Hệ sinh thái Công ty LATIO
            </span>
            <span className="text-neutral-600">/</span>
            <a
              href="https://latio.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              latio.vn
              <ArrowUpRight className="h-3 w-3 text-neutral-400" />
            </a>
            <a
              href="https://latioacademy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              latioacademy.com
              <ArrowUpRight className="h-3 w-3 text-neutral-400" />
            </a>
            <Link
              href="/he-sinh-thai/latio-event"
              className="transition-colors hover:text-white"
            >
              LATIO Event
            </Link>
            <Link
              href="/he-sinh-thai/latio-tech-ai"
              className="transition-colors hover:text-white"
            >
              LATIO Tech
            </Link>
          </div>
          <a
            href={`tel:${COMPANY_INFO.hotlines[0].replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#60A5FA]"
          >
            <Phone className="h-3 w-3" />
            {COMPANY_INFO.hotlines[0]}
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Công ty LATIO Trang chủ">
          <LatioLogo variant="dark" />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <Link
              href="/he-sinh-thai"
              onFocus={() => setMegaOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                pathname.startsWith("/he-sinh-thai")
                  ? "text-[#0057FF]"
                  : "text-[#111317] hover:bg-black/[0.04]"
              }`}
              aria-expanded={megaOpen}
            >
              Hệ sinh thái
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-[#0057FF]" : "text-[#6B7280]"
                }`}
              />
            </Link>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 top-full w-[780px] -translate-x-1/3 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white shadow-2xl shadow-black/10">
                    <div className="flex items-center justify-between border-b border-[#E2E4E9] bg-[#F6F6F3] px-6 py-4">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                          6 Mảng dịch vụ chuyên sâu
                        </p>
                        <p className="mt-0.5 text-xs text-[#555B66]">
                          Hệ sinh thái đa dịch vụ của Công ty TNHH Truyền thông và Công nghệ LATIO
                        </p>
                      </div>
                      <Link
                        href="/he-sinh-thai"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#111317] hover:text-[#0057FF]"
                      >
                        Xem tất cả
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 divide-x divide-y divide-[#F0F1F4]">
                      {DIVISIONS.map((division) => (
                        <Link
                          key={division.id}
                          href={`/he-sinh-thai/${division.slug}`}
                          className="group flex items-start gap-3.5 bg-white p-4.5 transition-colors hover:bg-[#F6F8FF]"
                        >
                          <span className="mt-0.5 font-display text-xs font-extrabold text-[#0057FF]">
                            {division.code}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-display text-sm font-bold text-[#111317] group-hover:text-[#0057FF]">
                                {division.name}
                              </p>
                              <span className="rounded bg-[#F3F4F6] px-2 py-0.5 text-[10px] font-semibold text-[#555B66] group-hover:bg-[#E8F0FF] group-hover:text-[#0057FF]">
                                {division.domainLabel}
                              </span>
                            </div>
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#555B66]">
                              {division.tagline}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-[#E2E4E9] bg-[#111317] px-6 py-3.5 text-xs text-neutral-300">
                      <span>Cần phối hợp nhiều mảng dịch vụ trong cùng một dự án?</span>
                      <Link
                        href="/lien-he"
                        className="inline-flex items-center gap-1 font-bold text-white hover:text-[#60A5FA]"
                      >
                        Đặt lịch tư vấn tổng thể
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#0057FF]"
                    : "text-[#111317] hover:bg-black/[0.04]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://latio.vn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-[#D8DBE2] bg-white px-3.5 py-2 text-xs font-bold text-[#111317] transition-colors hover:border-[#0057FF] hover:text-[#0057FF]"
          >
            latio.vn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/lien-he"
            className="inline-flex items-center gap-2 rounded-lg bg-[#111317] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0057FF]"
          >
            Liên hệ hợp tác
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D8DBE2] bg-white text-[#111317] lg:hidden"
          aria-label="Mở menu điều hướng"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#E2E4E9] bg-white lg:hidden"
          >
            <div className="max-h-[82vh] space-y-5 overflow-y-auto px-4 pb-6 pt-5">
              <div>
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0057FF]">
                    Hệ sinh thái LATIO (6 mảng)
                  </p>
                  <Link
                    href="/he-sinh-thai"
                    className="text-xs font-semibold text-[#111317] underline"
                  >
                    Tất cả
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {DIVISIONS.map((division) => (
                    <Link
                      key={division.id}
                      href={`/he-sinh-thai/${division.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[#E2E4E9] bg-[#F6F6F3] px-3.5 py-2.5 text-sm font-semibold text-[#111317]"
                    >
                      <span>
                        <span className="mr-2 font-display text-xs font-extrabold text-[#0057FF]">
                          {division.code}
                        </span>
                        {division.name}
                      </span>
                      <span className="text-[11px] text-[#555B66]">
                        {division.domainLabel}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1 border-t border-[#E2E4E9] pt-3">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#111317] hover:bg-[#F6F6F3]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <Link
                  href="/lien-he"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#111317] px-4 py-3 text-sm font-bold text-white"
                >
                  Liên hệ hợp tác
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${COMPANY_INFO.hotlines[0].replace(/\s/g, "")}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#D8DBE2] px-4 py-2.5 text-sm font-semibold text-[#111317]"
                >
                  <Phone className="h-4 w-4 text-[#0057FF]" />
                  Hotline: {COMPANY_INFO.hotlines[0]}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
