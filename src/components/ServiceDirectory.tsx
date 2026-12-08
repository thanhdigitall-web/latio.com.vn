"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { DIVISIONS } from "@/data/ecosystem";

export function ServiceDirectory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DIVISIONS[activeIndex];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left: Swiss Editorial 6-Row Interactive Directory */}
      <div className="divide-y divide-[#E2E4E9] border-y border-[#E2E4E9] lg:col-span-6">
        {DIVISIONS.map((division, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={division.id}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className={`group relative cursor-pointer py-5 pl-4 pr-3 transition-colors sm:py-6 ${
                isActive ? "bg-white" : "hover:bg-white/60"
              }`}
            >
              {/* Animated Cobalt Active Bar */}
              {isActive && (
                <motion.span
                  layoutId="serviceDirectoryIndicator"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-y-0 left-0 w-[3px] bg-[#0057FF]"
                />
              )}

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span
                    className={`mt-1 font-display text-xs font-extrabold ${
                      isActive ? "text-[#0057FF]" : "text-[#9CA3AF]"
                    }`}
                  >
                    {division.code}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`font-display text-xl font-extrabold tracking-tight transition-colors sm:text-2xl ${
                          isActive
                            ? "text-[#111317]"
                            : "text-[#374151] group-hover:text-[#111317]"
                        }`}
                      >
                        {division.name}
                      </h3>
                      <span
                        className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                          isActive
                            ? "bg-[#EEF4FF] text-[#0057FF]"
                            : "bg-[#EFEFE9] text-[#6B7280]"
                        }`}
                      >
                        {division.domainLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#555B66]">
                      {division.tagline}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/he-sinh-thai/${division.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isActive
                      ? "border-[#111317] bg-[#111317] text-white"
                      : "border-[#D8DBE2] bg-white text-[#555B66] group-hover:border-[#111317] group-hover:text-[#111317]"
                  }`}
                  aria-label={`Khám phá ${division.name}`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right: Sticky Editorial Preview Showcase */}
      <div className="lg:sticky lg:top-28 lg:col-span-6">
        <div className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white shadow-lg shadow-black/[0.03]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E4E9] bg-[#F6F6F3]">
                <img
                  src={current.image}
                  alt={current.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                    {current.code} — {current.category}
                  </span>
                  {current.externalUrl && (
                    <a
                      href={current.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#D8DBE2] px-2.5 py-1 text-xs font-bold text-[#111317] transition-colors hover:border-[#0057FF] hover:text-[#0057FF]"
                    >
                      {current.domainLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#111317]">
                  {current.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#555B66]">
                  {current.heroDescription}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#F0F1F4] pt-5 sm:grid-cols-2">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-semibold text-[#111317]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0057FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/he-sinh-thai/${current.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#111317] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#0057FF]"
                  >
                    Xem chi tiết dịch vụ
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {current.externalUrl && (
                    <a
                      href={current.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8DBE2] bg-white px-4 py-3 text-xs font-bold text-[#111317] transition-colors hover:border-[#111317]"
                    >
                      Truy cập {current.domainLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
