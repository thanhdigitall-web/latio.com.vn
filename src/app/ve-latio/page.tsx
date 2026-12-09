import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Compass, Eye, MapPin } from "lucide-react";
import { COMPANY_INFO, CORE_VALUES, MILESTONES } from "@/data/corporate";
import { PageHeroShell, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = pageMeta({
  title: "Về Công ty LATIO",
  description:
    "Tìm hiểu tầm nhìn, sứ mệnh, giá trị cốt lõi và hành trình phát triển của Công ty TNHH Truyền thông và Công nghệ LATIO (latio.com.vn).",
  path: "/ve-latio",
});

export default function AboutPage() {
  return (
    <div>
      <PageHeroShell
        eyebrow="Hồ sơ Công ty LATIO"
        title={
          <>
            Xây dựng hệ sinh thái dịch vụ{" "}
            <span className="text-[#0057FF]">thực chiến & đồng bộ</span>
          </>
        }
        description={`${COMPANY_INFO.legalName} khởi nguồn từ Đà Nẵng và mở rộng từ mũi nhọn Digital Marketing tại latio.vn thành hệ sinh thái đa dịch vụ gồm 6 mảng chuyên biệt dưới cổng thông tin latio.com.vn.`}
        rightSlot={
          <div className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white p-2.5 shadow-lg shadow-black/[0.04]">
            <img
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
              src="/images/hero-hq.jpg"
              alt="Không gian Công ty LATIO"
              className="aspect-[16/11] w-full rounded-xl object-cover"
            />
          </div>
        }
      />

      {/* Vision & Mission */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal className="rounded-2xl bg-[#111317] p-8 text-white sm:p-10">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-[#60A5FA]">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="mt-6 font-display text-2xl font-extrabold">
                Tầm nhìn
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-300">
                Trở thành hệ sinh thái dịch vụ Truyền thông, Công nghệ và Trải
                nghiệm Thương hiệu uy tín hàng đầu — nơi doanh nghiệp có thể tìm
                thấy giải pháp tăng trưởng thực chất, đồng bộ và dài hạn.
              </p>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-2xl border border-[#E2E4E9] bg-[#F6F6F3] p-8 sm:p-10"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0057FF]">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-6 font-display text-2xl font-extrabold text-[#111317]">
                Sứ mệnh
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#555B66]">
                Kết hợp tư duy sáng tạo bài bản cùng ứng dụng công nghệ thực tế
                vào hoạt động marketing, sự kiện, thương hiệu và đào tạo nhân sự
                — giúp doanh nghiệp tối ưu chi phí vận hành và nâng cao năng lực
                cạnh tranh bền vững.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-y border-[#E2E4E9] bg-[#F6F6F3] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0057FF]">
              Hành trình Phát triển
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#111317] sm:text-4xl">
              Dấu mốc Hình thành Hệ sinh thái LATIO
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {MILESTONES.map((item, idx) => (
              <Reveal
                key={item.year}
                delay={idx * 0.06}
                className="relative flex flex-col rounded-2xl border border-[#E2E4E9] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#0057FF]/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded bg-[#111317] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    {item.year}
                  </span>
                  <span className="font-mono text-[0.8125rem] font-bold text-[#9CA3AF]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-extrabold leading-snug text-[#111317]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#555B66]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values & HQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0057FF]">
              Giá trị Cốt lõi
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#111317] sm:text-4xl">
              4 Nguyên tắc làm việc tại Công ty LATIO
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <Reveal
                key={val.code}
                delay={idx * 0.05}
                className="rounded-2xl border border-[#E2E4E9] bg-[#F9F9F7] p-6"
              >
                <span className="font-display text-xs font-extrabold text-[#0057FF]">
                  {val.code}
                </span>
                <h3 className="mt-3 font-display text-lg font-extrabold text-[#111317]">
                  {val.title}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                  {val.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#555B66]">
                  {val.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E2E4E9] bg-[#F6F6F3] p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#111317] text-white">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0057FF]">
                  Trụ sở Chính Công ty
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#111317]">
                  {COMPANY_INFO.legalName}
                </p>
                <p className="mt-1 text-sm text-[#555B66]">
                  {COMPANY_INFO.headquarters}
                </p>
              </div>
            </div>
            <Link
              href="/lien-he"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#111317] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0057FF]"
            >
              Liên hệ làm việc
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
