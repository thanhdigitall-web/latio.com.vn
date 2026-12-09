"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DIVISIONS } from "@/data/ecosystem";

export function ServiceDirectory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DIVISIONS[activeIndex];

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
      {/* Left: Ultra-Clean 6-Row Luxury Index */}
      <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] lg:col-span-6">
        {DIVISIONS.map((division, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={division.id}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className="group relative flex cursor-pointer items-center justify-between gap-4 py-5 pl-4 pr-2 transition-colors sm:py-6"
            >
              {isActive && (
                <motion.span
                  layoutId="serviceDirectoryIndicator"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  className="absolute inset-y-2 left-0 w-[2.5px] rounded-full bg-[#0057FF]"
                />
              )}

              <div className="flex items-baseline gap-4 sm:gap-5">
                <span
                  className={`font-mono text-xs font-bold ${
                    isActive ? "text-[#0057FF]" : "text-[#9CA3AF]"
                  }`}
                >
                  {division.code}
                </span>
                <div>
                  <h3
                    className={`font-display text-xl font-bold tracking-[-0.02em] transition-colors sm:text-2xl ${
                      isActive
                        ? "text-[#111317]"
                        : "text-[#6B7280] group-hover:text-[#111317]"
                    }`}
                  >
                    {division.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#6B7280]">
                    {division.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`hidden text-xs font-semibold sm:inline ${
                    isActive ? "text-[#0057FF]" : "text-[#9CA3AF]"
                  }`}
                >
                  {division.domainLabel}
                </span>
                <Link
                  href={`/he-sinh-thai/${division.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isActive
                      ? "border-[#111317] bg-[#111317] text-white"
                      : "border-[#E5E7EB] text-[#6B7280] group-hover:border-[#111317] group-hover:text-[#111317]"
                  }`}
                  aria-label={`Xem ${division.name}`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right: Clean Minimal Showcase Frame */}
      <div className="lg:col-span-6">
        <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#F6F6F3]">
                <img
                  loading="lazy"
                  decoding="async"
                  src={current.image}
                  alt={current.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-7 sm:p-8">
                <p className="font-mono text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-[#0057FF]">
                  {current.code} · {current.domainLabel}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#111317]">
                  {current.tagline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#555B66]">
                  {current.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/he-sinh-thai/${current.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111317] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0057FF]"
                  >
                    Tìm hiểu thêm
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {current.externalUrl && (
                    <a
                      href={current.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#D8DBE2] px-4 py-2.5 text-xs font-bold text-[#111317] transition-colors hover:border-[#0057FF] hover:text-[#0057FF]"
                    >
                      Mở {current.domainLabel}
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
