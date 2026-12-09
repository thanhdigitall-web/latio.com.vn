import React from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import {
  CASE_STUDIES,
  CLIENT_LOGOS,
  COMPANY_INFO,
} from "@/data/corporate";
import { EditorialHero } from "@/components/EditorialHero";
import { ServiceDirectory } from "@/components/ServiceDirectory";
import { Reveal } from "@/components/MotionPrimitives";
import { LatioHeroBackground } from "@/components/LatioHeroBackground";
import { ChronoFloor, Tilt3D } from "@/components/ChronoDepth";

export const metadata: Metadata = pageMeta({
  title: "LATIO | Hệ sinh thái Đa dịch vụ Truyền thông, Công nghệ & AI",
  description:
    "Công ty TNHH Truyền thông và Công nghệ LATIO tại Đà Nẵng - hệ sinh thái 6 mảng: LATIO Agency (latio.vn), Academy, Event, Tech & AI, Media và Branding đồng hành tăng trưởng cùng doanh nghiệp.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const featuredWorks = CASE_STUDIES.slice(0, 4);

  return (
    <div className="overflow-x-clip bg-white">
      {/* 1. MONUMENTAL LIQUID-SAPPHIRE HERO */}
      <EditorialHero />

      {/* 2. QUIET REAL CLIENT TRUST STRIP */}
      <section className="border-b border-[#ECEEF2] bg-white py-9">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mb-6 text-center font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#9CA3AF]">
            Đồng hành cùng doanh nghiệp
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
          <div className="animate-marquee-smooth flex items-center gap-10">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 opacity-75 transition-opacity hover:opacity-100"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={client.logo}
                  alt={client.name}
                  className="h-9 w-9 rounded-lg object-contain"
                />
                <span className="font-display text-xs font-bold tracking-tight text-[#374151]">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SPACIOUS SWISS EDITORIAL ECOSYSTEM INDEX */}
      <section id="he-sinh-thai" className="bg-[#F8F8F6] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-[0.8125rem] font-bold uppercase tracking-[0.22em] text-[#0057FF]">
                Hệ sinh thái LATIO
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-[#111317] sm:text-5xl">
                6 mảng dịch vụ chuyên sâu.
              </h2>
            </div>
            <Link
              href="/he-sinh-thai"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#111317] transition-colors hover:text-[#0057FF]"
            >
              Xem chi tiết hệ sinh thái
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <ServiceDirectory />
        </div>
      </section>

      {/* 4. CURATED REAL WORKS GALLERY (SPACIOUS & UNCLUTTERED) */}
      <section className="border-t border-[#ECEEF2] bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-[0.8125rem] font-bold uppercase tracking-[0.22em] text-[#0057FF]">
                Dự án tiêu biểu
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-[#111317] sm:text-5xl">
                Sản phẩm đã triển khai thực tế.
              </h2>
            </div>
            <Link
              href="/du-an"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#111317] transition-colors hover:text-[#0057FF]"
            >
              Xem tất cả ({CASE_STUDIES.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {featuredWorks.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06}>
                <Tilt3D>
                <Link
                  href={`/du-an/${project.slug}`}
                  className="group block"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#ECEEF2] bg-[#F8F8F6] p-3 transition-all duration-300 group-hover:border-[#0057FF]/40 group-hover:shadow-xl group-hover:shadow-black/[0.04]">
                    <div className="overflow-hidden rounded-xl bg-white">
                      <img
                  loading="lazy"
                  decoding="async"
                        src={project.image}
                        alt={project.title}
                        className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4 px-1">
                    <div>
                      <p className="text-xs font-semibold text-[#6B7280]">
                        {project.client} · {project.industry}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#111317] transition-colors group-hover:text-[#0057FF]">
                        {project.title}
                      </h3>
                    </div>
                    <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] text-[#111317] transition-all group-hover:border-[#0057FF] group-hover:bg-[#0057FF] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MINIMALIST PRESTIGE CLOSING CTA */}
      <section className="relative overflow-hidden bg-[#020510] py-24 text-white sm:py-28">
        <LatioHeroBackground subtle />
        <ChronoFloor className="opacity-70" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <p className="font-mono text-[0.8125rem] font-semibold uppercase tracking-[0.26em] text-[#F2D591]">
              Công ty LATIO · Đà Nẵng
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-6xl">
              Cùng tạo nên giá trị khác biệt.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Trao đổi trực tiếp cùng đội ngũ LATIO cho dự án tiếp theo của
              doanh nghiệp bạn.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/lien-he"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFF5DA] via-[#F2D591] to-[#E2BA63] px-7 py-3.5 text-sm font-bold text-[#091124] shadow-lg shadow-[#E8C67A]/20 transition-all hover:brightness-105"
              >
                Liên hệ hợp tác
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${COMPANY_INFO.hotlines[0].replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#E8C67A]/35 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#F2D591] hover:bg-white/[0.06]"
              >
                <Phone className="h-4 w-4 text-[#F2D591]" />
                {COMPANY_INFO.hotlines[0]}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
