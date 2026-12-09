import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { DIVISIONS } from "@/data/ecosystem";
import { FUTURE_INITIATIVES } from "@/data/corporate";
import { PageHeroShell, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = pageMeta({
  title: "Hệ sinh thái Đa dịch vụ",
  description:
    "Khám phá 6 mảng dịch vụ chuyên biệt của Công ty LATIO: LATIO Agency (latio.vn), LATIO Academy, LATIO Event, LATIO Tech & AI, LATIO Media & Studio và LATIO Branding & Design.",
  path: "/he-sinh-thai",
});

export default function EcosystemPage() {
  return (
    <div>
      <PageHeroShell
        eyebrow="Kiến trúc Hệ sinh thái Công ty LATIO"
        title={
          <>
            6 Mảng Dịch vụ <span className="text-[#0057FF]">Chuyên biệt</span>
          </>
        }
        description="Mỗi mảng dịch vụ được vận hành chuyên sâu trong lĩnh vực riêng — từ latio.vn (Digital Agency), LATIO Academy, LATIO Event đến Tech, Media và Branding — cùng chia sẻ chuẩn mực thẩm mỹ và quy trình quản trị thống nhất."
      />

      <section className="bg-[#F6F6F3] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
          {DIVISIONS.map((division, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <Reveal key={division.id} delay={0.04}>
                <div className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white transition-shadow hover:shadow-lg">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`relative min-h-[260px] border-b border-[#E2E4E9] bg-[#F6F6F3] lg:col-span-5 lg:border-b-0 ${
                        isEven
                          ? "lg:order-2 lg:border-l"
                          : "lg:border-r"
                      }`}
                    >
                      <img
                  loading="lazy"
                  decoding="async"
                        src={division.image}
                        alt={division.name}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-4 top-4 flex items-center gap-2">
                        <span className="rounded bg-[#111317] px-2.5 py-1 font-display text-xs font-bold text-white">
                          {division.code}
                        </span>
                        <span className="rounded bg-white/95 px-2.5 py-1 text-xs font-bold text-[#111317] shadow-xs">
                          {division.domainLabel}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 ${
                        isEven ? "lg:order-1" : ""
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                          {division.category}
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-extrabold text-[#111317] sm:text-3xl">
                          {division.name}
                        </h2>
                        <p className="mt-1.5 text-sm font-semibold text-[#374151]">
                          {division.tagline}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-[#555B66]">
                          {division.heroDescription}
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {division.highlights.map((item) => (
                            <div
                              key={item}
                              className="flex items-start gap-2 rounded-lg border border-[#F0F1F4] bg-[#F9F9F7] px-3.5 py-2.5 text-xs font-semibold text-[#111317]"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0057FF]" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0F1F4] pt-6">
                        <span className="text-xs font-semibold text-[#6B7280]">
                          {division.domainLabel}
                        </span>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <Link
                            href={`/he-sinh-thai/${division.slug}`}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#111317] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0057FF]"
                          >
                            Xem chi tiết dịch vụ
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          {division.externalUrl && (
                            <a
                              href={division.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8DBE2] bg-white px-4 py-2.5 text-xs font-bold text-[#111317] transition-colors hover:border-[#0057FF] hover:text-[#0057FF]"
                            >
                              Mở {division.domainLabel}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Future Expansion */}
      <section className="bg-charcoal-grid py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
              Lộ trình Mở rộng
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold">
              Các mảng dịch vụ mới đang được phát triển
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              Công ty LATIO định hướng phát triển hệ sinh thái mở — sẵn sàng
              tích hợp thêm các mảng dịch vụ bổ trợ nhằm phục vụ trọn vẹn nhu
              cầu kinh doanh của khách hàng.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FUTURE_INITIATIVES.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-white/15 bg-white/[0.03] p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-white">
                    {item.name}
                  </h3>
                  <span className="rounded bg-white/10 px-2.5 py-1 text-xs font-semibold text-neutral-200">
                    {item.status}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
