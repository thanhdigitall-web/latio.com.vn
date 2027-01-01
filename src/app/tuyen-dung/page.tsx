import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CareersBoard } from "@/components/CareersBoard";
import { COMPANY_INFO } from "@/data/corporate";
import { PageHeroShell } from "@/components/MotionPrimitives";

export const metadata: Metadata = pageMeta({
  title: "Tuyển dụng & Cơ hội Nghề nghiệp",
  description:
    "Gia nhập hệ sinh thái đa dịch vụ Công ty LATIO tại Đà Nẵng: Marketing, Công nghệ, Sự kiện, Đào tạo, Media và Thiết kế Thương hiệu.",
  path: "/tuyen-dung",
});

export default function CareersPage() {
  return (
    <div>
      <PageHeroShell
        eyebrow="LATIO Careers"
        title={
          <>
            Cơ hội nghề nghiệp tại{" "}
            <span className="text-[#0057FF]">Công ty LATIO</span>
          </>
        }
        description="Môi trường làm việc năng động, coi trọng năng lực thực chiến và cơ hội tiếp xúc đa dạng dự án trên cả 6 mảng dịch vụ tại Đà Nẵng."
      />

      <section className="bg-[#F6F6F3] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <CareersBoard />

          <div className="mt-14 rounded-2xl bg-[#111317] p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                  Hồ sơ Tự do (Open Application)
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold">
                  Chưa thấy vị trí phù hợp với thế mạnh của bạn?
                </h2>
                <p className="mt-2 text-sm text-neutral-300">
                  Hãy gửi CV & Portfolio về bộ phận Nhân sự Công ty LATIO. Chúng
                  tôi luôn chào đón các ứng viên yêu nghề và cầu tiến.
                </p>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.careersEmail}?subject=${encodeURIComponent(
                  "[Open Application] Ứng tuyển Công ty LATIO"
                )}`}
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#0057FF] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1D6BFF]"
              >
                Gửi CV: {COMPANY_INFO.careersEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
