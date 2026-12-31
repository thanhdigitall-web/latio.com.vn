"use client";

import React, { useState } from "react";
import { Briefcase, CheckCircle2, MapPin, Wallet, Send } from "lucide-react";
import { JOB_OPENINGS, COMPANY_INFO } from "@/data/corporate";
import { DIVISIONS } from "@/data/ecosystem";

export function CareersBoard() {
  const [selectedDiv, setSelectedDiv] = useState("all");
  const [appliedJobId, setAppliedJobId] = useState<string | null>(null);

  const filteredJobs =
    selectedDiv === "all"
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((job) => job.divisionSlug === selectedDiv);

  return (
    <div>
      {/* Filter */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedDiv("all")}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
            selectedDiv === "all"
              ? "bg-slate-950 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"
          }`}
        >
          Tất cả vị trí ({JOB_OPENINGS.length})
        </button>
        {DIVISIONS.filter((div) => JOB_OPENINGS.some((job) => job.divisionSlug === div.slug)).map((div) => (
          <button
            key={div.slug}
            type="button"
            onClick={() => setSelectedDiv(div.slug)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              selectedDiv === div.slug
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300"
            }`}
          >
            {div.name}
          </button>
        ))}
      </div>

      {/* Job Cards */}
      <div className="space-y-4">
        {filteredJobs.map((job) => {
          const isApplied = appliedJobId === job.id;
          return (
            <div
              key={job.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                      {job.division}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {job.level}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-slate-950">
                    {job.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {job.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-blue-600" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                      {job.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                      <Wallet className="h-3.5 w-3.5 text-blue-600" />
                      {job.salary}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  {isApplied ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        Gửi CV về {COMPANY_INFO.careersEmail}
                      </span>
                    </div>
                  ) : (
                    <a
                      href={`mailto:${COMPANY_INFO.careersEmail}?subject=${encodeURIComponent(
                        `[Ứng tuyển Công ty LATIO] ${job.title} - ${job.division}`
                      )}`}
                      onClick={() => setAppliedJobId(job.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-blue-600"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Ứng tuyển ngay
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
