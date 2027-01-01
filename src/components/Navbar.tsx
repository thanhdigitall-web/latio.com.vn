"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowUpRight, Menu, X, ArrowRight } from "lucide-react";
import { DIVISIONS } from "@/data/ecosystem";
import { COMPANY_INFO } from "@/data/corporate";
import { LatioLogo } from "./LatioLogo";

const NAV_LINKS = [
  { href: "/du-an", label: "Dự án" },
  { href: "/ve-latio", label: "Về Công ty" },
  { href: "/hop-tac", label: "Hợp tác" },
  { href: "/blog", label: "Blog" },
  { href: "/tuyen-dung", label: "Tuyển dụng" },
];

/** Chỉ hiện trong menu điện thoại và chân trang, để thanh menu chính gọn. */
const MORE_LINKS = [
  { href: "/quy-trinh", label: "Quy trình làm việc" },
  { href: "/ho-so-nang-luc", label: "Hồ sơ năng lực" },
  { href: "/chan-doan", label: "Chẩn đoán marketing" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/cau-hoi-thuong-gap", label: "Câu hỏi thường gặp" },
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
      className={`no-print sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E5E7EB] bg-white/95 shadow-xs backdrop-blur-xl"
          : "border-b border-[#ECEEF2] bg-white"
      }`}
    >
      {/* Single Slim Executive Navigation Row */}
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Công ty LATIO Trang chủ">
          <LatioLogo variant="dark" />
        </Link>

        {/* Centered Desktop Navigation */}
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
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                pathname.startsWith("/he-sinh-thai")
                  ? "text-[#0057FF]"
                  : "text-[#111317] hover:bg-black/[0.04]"
              }`}
              aria-expanded={megaOpen}
            >
              Hệ sinh thái
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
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
                  className="absolute left-1/2 top-full w-[740px] -translate-x-1/3 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white shadow-2xl shadow-black/10">
                    <div className="flex items-center justify-between border-b border-[#F0F1F4] px-6 py-3.5">
                      <span className="text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-[#0057FF]">
                        Hệ sinh thái Công ty LATIO
                      </span>
                      <Link
                        href="/he-sinh-thai"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#555B66] hover:text-[#111317]"
                      >
                        Xem tất cả
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 divide-x divide-y divide-[#F3F4F6]">
                      {DIVISIONS.map((division) => (
                        <Link
                          key={division.id}
                          href={`/he-sinh-thai/${division.slug}`}
                          className="group flex items-start gap-3.5 p-4 transition-colors hover:bg-[#F8FAFF]"
                        >
                          <span className="mt-0.5 font-mono text-xs font-bold text-[#0057FF]">
                            {division.code}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-display text-sm font-bold text-[#111317] group-hover:text-[#0057FF]">
                                {division.name}
                              </p>
                              <span className="text-[0.8125rem] font-medium text-[#6B7280]">
                                {division.domainLabel}
                              </span>
                            </div>
                            <p className="mt-0.5 line-clamp-1 text-xs text-[#6B7280]">
                              {division.tagline}
                            </p>
                          </div>
                        </Link>
                      ))}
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
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-colors xl:px-4 ${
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

        {/* Clean Single Right Action */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://latio.vn"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 px-2.5 py-2 text-xs font-bold text-[#555B66] transition-colors hover:text-[#0057FF] xl:inline-flex"
          >
            latio.vn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/lien-he"
            className="inline-flex items-center gap-2 rounded-full bg-[#111317] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0057FF]"
          >
            Liên hệ
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E4E9] text-[#111317] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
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
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {DIVISIONS.map((division) => (
                  <Link
                    key={division.id}
                    href={`/he-sinh-thai/${division.slug}`}
                    className="flex items-center justify-between rounded-xl border border-[#ECEEF2] bg-[#F8F8F6] px-3.5 py-2.5 text-sm font-semibold text-[#111317]"
                  >
                    <span>
                      <span className="mr-2 font-mono text-xs font-bold text-[#0057FF]">
                        {division.code}
                      </span>
                      {division.name}
                    </span>
                    <span className="text-[0.8125rem] text-[#6B7280]">
                      {division.domainLabel}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-1 border-t border-[#ECEEF2] pt-3">
                {[...NAV_LINKS, ...MORE_LINKS].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#111317]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <Link
                href="/lien-he"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#111317] px-4 py-3 text-sm font-bold text-white"
              >
                Liên hệ hợp tác - {COMPANY_INFO.hotlines[0]}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
