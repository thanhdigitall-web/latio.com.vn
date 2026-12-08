import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Phone } from "lucide-react";
import {
  CASE_STUDIES,
  CLIENT_LOGOS,
  COMPANY_INFO,
  CORE_VALUES,
  FUTURE_INITIATIVES,
  NEWS_ARTICLES,
} from "@/data/corporate";
import { EditorialHero } from "@/components/EditorialHero";
import { ServiceDirectory } from "@/components/ServiceDirectory";
import { Reveal } from "@/components/MotionPrimitives";
import { StudioBackground } from "@/components/StudioBackground";

const WORKFLOW_STEPS = [
  {
    step: "01",
    unit: "LATIO Branding",
    title: "Định vị & Nhận diện",
    desc: "Chuẩn hóa hình ảnh thương hiệu, bao bì và tài sản thị giác trước khi mở rộng truyền thông.",
  },
  {
    step: "02",
    unit: "LATIO Tech & AI",
    title: "Website & Hạ tầng Số",
    desc: "Xây dựng website tốc độ cao chuẩn SEO, kết nối hệ thống tiếp nhận và quản lý khách hàng.",
  },
  {
    step: "03",
    unit: "LATIO Media",
    title: "Sản xuất Hình ảnh & Video",
    desc: "Ghi hình không gian, sản phẩm, TVC và video ngắn sắc nét phục vụ đa kênh.",
  },
  {
    step: "04",
    unit: "LATIO Agency (latio.vn)",
    title: "Vận hành Marketing & Ads",
    desc: "Chăm sóc Fanpage, nội dung đa nền tảng và quảng cáo chuyển đổi bám sát doanh số.",
  },
  {
    step: "05",
    unit: "LATIO Event",
    title: "Sự kiện & Điểm chạm Thực tế",
    desc: "Tổ chức khai trương, hội nghị, activation kết nối trực tiếp khách hàng và đối tác.",
  },
  {
    step: "06",
    unit: "LATIO Academy",
    title: "Đào tạo & Chuyển giao",
    desc: "Nâng cao năng lực đội ngũ nội bộ để doanh nghiệp chủ động vận hành bền vững.",
  },
];

export default function HomePage() {
  const featuredWorks = CASE_STUDIES.slice(0, 4);

  return (
    <div className="overflow-x-clip">
      {/* 1. BESPOKE ARCHITECTURAL EDITORIAL HERO */}
      <EditorialHero />

      {/* 2. AUTHENTIC CLIENT LOGO STRIP (FROM LATIO.VN) */}
      <section className="border-b border-[#E2E4E9] bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B7280]">
            Thương hiệu & Đối tác đã đồng hành cùng LATIO
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />
          <div className="animate-marquee-smooth flex items-center gap-6">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-xl border border-[#ECEEF2] bg-[#F9F9F7] px-4 py-2.5 transition-colors hover:border-[#D4D7DF] hover:bg-white"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-9 w-9 rounded-lg object-contain"
                />
                <div className="pr-1">
                  <p className="font-display text-xs font-bold text-[#111317]">
                    {client.name}
                  </p>
                  <p className="text-[10px] text-[#6B7280]">
                    {client.industry}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SWISS EDITORIAL SERVICE INDEX (6 DIVISIONS) */}
      <section
        id="he-sinh-thai"
        className="relative overflow-hidden bg-[#F6F6F3] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="animate-silk-b pointer-events-none absolute -left-24 top-16 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,87,255,0.065)_0%,transparent_70%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="animate-silk-a pointer-events-none absolute -right-24 bottom-10 h-[380px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(214,179,132,0.12)_0%,transparent_70%)] blur-2xl"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0057FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0057FF]" />
                Hệ sinh thái Công ty LATIO
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#111317] sm:text-4xl lg:text-[42px]">
                6 mảng dịch vụ chuyên sâu — kết nối trong một hệ thống
              </h2>
            </div>
            <Link
              href="/he-sinh-thai"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#111317] transition-colors hover:text-[#0057FF]"
            >
              Xem tổng quan hệ sinh thái
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <ServiceDirectory />
        </div>
      </section>

      {/* 4. SELECTED REAL WORKS — CLEAN MAGAZINE GALLERY */}
      <section className="border-t border-[#E2E4E9] bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0057FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0057FF]" />
                Dự án Thực tế
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#111317] sm:text-4xl lg:text-[42px]">
                Tuyển tập sản phẩm & chiến dịch đã triển khai
              </h2>
            </div>
            <Link
              href="/du-an"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#D4D7DF] bg-[#F6F6F3] px-5 py-2.5 text-sm font-bold text-[#111317] transition-colors hover:border-[#111317] hover:bg-white"
            >
              Xem toàn bộ {CASE_STUDIES.length} dự án
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredWorks.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06}>
                <Link
                  href={`/du-an/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E4E9] bg-[#F6F6F3] transition-all duration-300 hover:-translate-y-1 hover:border-[#0057FF]/50 hover:shadow-xl hover:shadow-black/[0.05]"
                >
                  <div className="border-b border-[#E2E4E9] p-3.5 sm:p-4">
                    <div className="overflow-hidden rounded-xl border border-[#E2E4E9] bg-white">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col bg-white p-6">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2.5">
                        {project.clientLogo && (
                          <img
                            src={project.clientLogo}
                            alt={project.client}
                            className="h-7 w-7 rounded-md border border-[#E2E4E9] object-contain p-0.5"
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
                    <h3 className="mt-3 font-display text-xl font-extrabold leading-snug text-[#111317] transition-colors group-hover:text-[#0057FF]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#555B66]">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#F0F1F4] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.divisionNames.map((name) => (
                          <span
                            key={name}
                            className="rounded bg-[#F6F6F3] px-2 py-0.5 text-[11px] font-semibold text-[#374151]"
                          >
                            {name}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#111317] group-hover:text-[#0057FF]">
                        Chi tiết
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MATTE CHARCOAL ARCHITECTURAL BAND — COLLABORATIVE WORKFLOW */}
      <section className="relative overflow-hidden bg-[#111317] py-20 text-white sm:py-28">
        <StudioBackground variant="charcoal" interactive />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                Quy trình Phối hợp Đa dịch vụ
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
                Một đầu mối phối hợp — xuyên suốt từ thương hiệu đến doanh thu
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-neutral-400">
              Doanh nghiệp có thể sử dụng độc lập từng mảng dịch vụ hoặc kết hợp
              trọn gói để tiết kiệm thời gian điều phối và giữ vững độ đồng nhất
              thương hiệu.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 0.05}
                className="border-b border-r border-white/10 p-7 transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-extrabold tracking-widest text-[#3B82F6]">
                    {item.step}
                  </span>
                  <span className="rounded bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-300">
                    {item.unit}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                  {item.desc}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Upcoming Services Strip */}
          <div className="mt-12 grid grid-cols-1 gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
                Mở rộng Hệ sinh thái
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                Các mảng dịch vụ bổ trợ trong lộ trình phát triển
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {FUTURE_INITIATIVES.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-white/10 bg-[#111317] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold text-white">
                      {item.name}
                    </p>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-neutral-300">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMPANY VALUES & PHILOSOPHY */}
      <section className="border-b border-[#E2E4E9] bg-[#F6F6F3] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0057FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0057FF]" />
                Về Công ty LATIO
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#111317] sm:text-4xl">
                Làm nghề chỉn chu, lấy hiệu quả thực tế của khách hàng làm gốc
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#555B66]">
                {COMPANY_INFO.legalName} khởi nguồn tại Đà Nẵng với mong muốn
                xây dựng một đội ngũ đa chuyên môn thực thụ — nơi sáng tạo, kỹ
                thuật và vận hành luôn đi cùng nhau.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/ve-latio"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111317] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0057FF]"
                >
                  Tìm hiểu về Công ty
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/tuyen-dung"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4D7DF] bg-white px-5 py-3 text-sm font-bold text-[#111317] hover:border-[#111317]"
                >
                  Cơ hội nghề nghiệp
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {CORE_VALUES.map((val, idx) => (
                <Reveal
                  key={val.code}
                  delay={idx * 0.06}
                  className="rounded-2xl border border-[#E2E4E9] bg-white p-6"
                >
                  <span className="font-display text-xs font-extrabold text-[#0057FF]">
                    {val.code}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#111317]">
                    {val.title}
                  </h3>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                    {val.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555B66]">
                    {val.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. EDITORIAL NEWSROOM */}
      <section className="bg-white py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0057FF]">
                Tin tức & Góc nhìn
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#111317]">
                Cập nhật mới nhất từ Công ty LATIO
              </h2>
            </div>
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111317] hover:text-[#0057FF]"
            >
              Xem tất cả bài viết
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 divide-y divide-[#E2E4E9] border-y border-[#E2E4E9] md:grid-cols-3 md:divide-x md:divide-y-0">
            {NEWS_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                href={`/tin-tuc/${article.slug}`}
                className="group flex flex-col py-7 transition-colors hover:bg-[#F9F9F7] md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="overflow-hidden rounded-xl border border-[#E2E4E9] bg-[#F6F6F3]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-center gap-2.5 text-xs text-[#6B7280]">
                  <span className="font-bold text-[#0057FF]">
                    {article.category}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {article.date}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-[#111317] transition-colors group-hover:text-[#0057FF]">
                  {article.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#555B66]">
                  {article.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#111317] group-hover:text-[#0057FF]">
                  Đọc chi tiết
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLEAN ARCHITECTURAL CONTACT CTA */}
      <section className="bg-[#F6F6F3] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-[#111317] px-6 py-12 text-white sm:px-12 sm:py-16">
            <StudioBackground variant="charcoal" interactive={false} />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#60A5FA]">
                  Kết nối cùng Công ty LATIO
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                  Cùng trao đổi về dự án tiếp theo của doanh nghiệp bạn
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  Liên hệ trực tiếp để nhận tư vấn giải pháp riêng lẻ tại{" "}
                  <strong className="text-white">latio.vn</strong>,{" "}
                  <strong className="text-white">LATIO Academy</strong>,{" "}
                  <strong className="text-white">LATIO Event</strong> hoặc gói
                  phối hợp nhiều mảng dịch vụ.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/lien-he"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0057FF] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1D6BFF]"
                >
                  Đặt lịch tư vấn
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${COMPANY_INFO.hotlines[0].replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-[#60A5FA]" />
                  {COMPANY_INFO.hotlines[0]}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
