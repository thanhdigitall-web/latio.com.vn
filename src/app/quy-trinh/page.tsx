import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeroShell } from "@/components/MotionPrimitives";
import { PROCESS_STEPS } from "@/data/operating";
import { breadcrumb, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Quy trình làm việc cùng LATIO",
  description:
    "Năm bước làm việc với LATIO: tiếp nhận, khảo sát, đề xuất, triển khai, đo và điều chỉnh. Mỗi bước ghi rõ bạn nhận được gì và cần chuẩn bị gì.",
  path: "/quy-trinh",
});

export default function ProcessPage() {
  return (
    <div>
      <JsonLd data={breadcrumb([{ name: "Quy trình làm việc", path: "/quy-trinh" }])} />
      <PageHeroShell
        eyebrow="Quy trình làm việc"
        title={
          <>
            Bạn biết trước <span className="text-[#0057FF]">điều gì sẽ xảy ra</span>
          </>
        }
        description="Năm bước, áp dụng cho cả một dịch vụ lẻ lẫn gói kết hợp nhiều mảng. Mỗi bước đều có thứ để bạn cầm và kiểm tra."
      />
      <section className="bg-white py-14 sm:py-20">
        <ol className="mx-auto max-w-5xl px-4 sm:px-6">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.name} className="relative grid gap-5 pb-12 pl-14 last:pb-0 sm:pl-20 lg:grid-cols-2 lg:gap-12">
              {i < PROCESS_STEPS.length - 1 && (
                <span aria-hidden="true" className="absolute bottom-0 left-5 top-12 w-px bg-[#D8DBE2] sm:left-6" />
              )}
              <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#0057FF] font-display text-base font-extrabold text-white sm:h-12 sm:w-12">
                {i + 1}
              </span>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#111317] sm:pt-1.5">{step.name}</h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#555B66]">{step.doing}</p>
              </div>
              <dl className="space-y-4 rounded-2xl bg-[#F6F6F3] p-5 sm:p-6">
                <div>
                  <dt className="text-sm font-bold text-[#0057FF]">Bạn nhận được</dt>
                  <dd className="mt-1 text-base leading-relaxed text-[#111317]">{step.youGet}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-[#555B66]">LATIO cần ở bạn</dt>
                  <dd className="mt-1 text-base leading-relaxed text-[#374151]">{step.weNeed}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-[#111317] py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold">Bước đầu tiên mất khoảng 2 phút</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-300">
              Trả lời 8 câu hỏi để biết doanh nghiệp đang nghẽn ở đâu. Xem kết quả ngay, không cần để
              lại số điện thoại.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/chan-doan" className="inline-flex items-center gap-2 rounded-lg bg-[#0057FF] px-6 py-3.5 text-sm font-bold hover:bg-[#1D6BFF]">
              Làm bài chẩn đoán
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/lien-he" className="inline-flex items-center rounded-lg border border-white/25 px-6 py-3.5 text-sm font-bold hover:border-white">
              Trao đổi trực tiếp
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
