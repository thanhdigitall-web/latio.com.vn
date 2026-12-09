"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, Maximize2, X } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/data/corporate";
import { DIVISIONS } from "@/data/ecosystem";

export function ProjectsGrid() {
  const [selectedDivision, setSelectedDivision] = useState<string>("all");
  const [previewProject, setPreviewProject] = useState<CaseStudy | null>(null);

  const filtered =
    selectedDivision === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((project) =>
          project.divisionSlugs.includes(selectedDivision)
        );

  const featuredProject = selectedDivision === "all" ? filtered[0] : null;
  const gridProjects = featuredProject ? filtered.slice(1) : filtered;

  return (
    <div>
      {/* Editorial Filter Bar */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E4E9] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedDivision("all")}
            className={`relative rounded-lg px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
              selectedDivision === "all"
                ? "text-white"
                : "border border-[#D8DBE2] bg-white text-[#111317] hover:border-[#111317]"
            }`}
          >
            {selectedDivision === "all" && (
              <motion.span
                layoutId="projectFilterActive"
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[#111317]"
              />
            )}
            <span className="relative z-10">
              Tất cả ({String(CASE_STUDIES.length).padStart(2, "0")})
            </span>
          </button>

          {DIVISIONS.map((div) => {
            const active = selectedDivision === div.slug;
            return (
              <button
                key={div.slug}
                type="button"
                onClick={() => setSelectedDivision(div.slug)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "border border-[#D8DBE2] bg-white text-[#555B66] hover:border-[#0057FF] hover:text-[#111317]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterActive"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#0057FF]"
                  />
                )}
                <span className="relative z-10">{div.name}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
          Hiển thị {filtered.length} dự án thực tế
        </p>
      </div>

      {/* Featured Lead Case Study (Full Width Editorial Frame) */}
      {featuredProject && (
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white shadow-xs transition-shadow hover:shadow-lg"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Clean Unobstructed Portfolio Board */}
            <div className="relative border-b border-[#E2E4E9] bg-[#F6F6F3] p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="group relative overflow-hidden rounded-xl border border-[#E2E4E9] bg-white">
                <Link href={`/du-an/${featuredProject.slug}`} className="block">
                  <img
                  loading="lazy"
                  decoding="async"
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setPreviewProject(featuredProject)}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#111317]/85 px-3 py-1.5 text-[0.8125rem] font-semibold text-white opacity-95 backdrop-blur-sm transition-colors hover:bg-[#0057FF]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Phóng to
                </button>
              </div>
            </div>

            {/* Editorial Info Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded bg-[#EEF4FF] px-2.5 py-1 text-[0.8125rem] font-bold uppercase tracking-wider text-[#0057FF]">
                    Dự án nổi bật
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B7280]">
                    <MapPin className="h-3.5 w-3.5" />
                    {featuredProject.location} • {featuredProject.year}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  {featuredProject.clientLogo && (
                    <img
                  loading="lazy"
                  decoding="async"
                      src={featuredProject.clientLogo}
                      alt={featuredProject.client}
                      className="h-10 w-10 rounded-lg border border-[#E2E4E9] bg-white object-contain p-1"
                    />
                  )}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#555B66]">
                      {featuredProject.client}
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      {featuredProject.industry}
                    </p>
                  </div>
                </div>

                <Link href={`/du-an/${featuredProject.slug}`} className="group block">
                  <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug tracking-tight text-[#111317] transition-colors group-hover:text-[#0057FF]">
                    {featuredProject.title}
                  </h2>
                </Link>

                <p className="mt-3 text-sm leading-relaxed text-[#555B66]">
                  {featuredProject.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {featuredProject.divisionNames.map((name) => (
                    <span
                      key={name}
                      className="rounded-md border border-[#E2E4E9] bg-[#F6F6F3] px-2.5 py-1 text-[0.8125rem] font-semibold text-[#111317]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#E2E4E9] pt-5">
                <span className="text-xs font-medium text-[#6B7280]">
                  {featuredProject.scopeLabel}
                </span>
                <Link
                  href={`/du-an/${featuredProject.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111317] transition-colors hover:text-[#0057FF]"
                >
                  Chi tiết dự án
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.article>
      )}

      {/* Clean 2-Column Editorial Portfolio Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-8 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {gridProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0057FF]/50 hover:shadow-xl hover:shadow-black/[0.05]"
            >
              {/* Crisp Framed 16:9 Portfolio Image — Zero Overlays Obscuring Work */}
              <div className="relative border-b border-[#E2E4E9] bg-[#F6F6F3] p-3.5 sm:p-4">
                <div className="relative overflow-hidden rounded-xl border border-[#E2E4E9] bg-white">
                  <Link href={`/du-an/${project.slug}`} className="block">
                    <img
                  loading="lazy"
                  decoding="async"
                      src={project.image}
                      alt={project.title}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPreviewProject(project)}
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#111317]/85 px-2.5 py-1.5 text-[0.8125rem] font-semibold text-white opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:bg-[#0057FF]"
                    aria-label={`Phóng to dự án ${project.client}`}
                  >
                    <Maximize2 className="h-3 w-3" />
                    Xem lớn
                  </button>
                </div>
              </div>

              {/* Clean Typographic Metadata */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2.5">
                    {project.clientLogo && (
                      <img
                  loading="lazy"
                  decoding="async"
                        src={project.clientLogo}
                        alt={project.client}
                        className="h-7 w-7 rounded-md border border-[#E2E4E9] bg-white object-contain p-0.5"
                      />
                    )}
                    <span className="font-bold text-[#111317]">
                      {project.client}
                    </span>
                  </div>
                  <span className="text-[#6B7280]">
                    {project.industry} • {project.year}
                  </span>
                </div>

                <Link href={`/du-an/${project.slug}`} className="mt-3 block">
                  <h3 className="font-display text-xl font-extrabold leading-snug tracking-tight text-[#111317] transition-colors group-hover:text-[#0057FF]">
                    {project.title}
                  </h3>
                </Link>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#555B66]">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.divisionNames.map((name) => (
                    <span
                      key={name}
                      className="rounded-md bg-[#F6F6F3] px-2.5 py-1 text-[0.8125rem] font-semibold text-[#111317]"
                    >
                      {name}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F0F1F4] pt-4">
                  <span className="text-xs font-medium text-[#6B7280]">
                    {project.scopeLabel}
                  </span>
                  <Link
                    href={`/du-an/${project.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#111317] transition-colors group-hover:text-[#0057FF]"
                  >
                    Chi tiết
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal for Quick Preview */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl overflow-hidden rounded-2xl bg-white p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111317] text-white hover:bg-[#0057FF]"
                aria-label="Đóng"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                  loading="lazy"
                  decoding="async"
                src={previewProject.image}
                alt={previewProject.title}
                className="max-h-[78vh] w-full rounded-xl object-contain"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 px-2 pt-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#111317]">
                    {previewProject.client} — {previewProject.scopeLabel}
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    {previewProject.industry} • {previewProject.location}
                  </p>
                </div>
                <Link
                  href={`/du-an/${previewProject.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#111317] px-4 py-2 text-xs font-bold text-white hover:bg-[#0057FF]"
                >
                  Xem hồ sơ dự án đầy đủ
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
