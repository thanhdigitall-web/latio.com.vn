import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PageHeroShell } from "@/components/MotionPrimitives";
import { COMPANY_INFO } from "@/data/corporate";
import { FAQ_GROUPS } from "@/data/operating";
import { breadcrumb, faqPage, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { slugify } from "@/lib/blog";

export const metadata: Metadata = pageMeta({
  title: "Câu hỏi thường gặp về Công ty LATIO",
  description:
    "Giải đáp về Công ty LATIO tại Đà Nẵng: sáu mảng dịch vụ, chi phí, ngân sách quảng cáo, cách làm việc, quyền sở hữu tài khoản, hợp tác và tuyển dụng.",
  path: "/cau-hoi-thuong-gap",
});

export default function FaqPage() {
  return (
    <div>
      <JsonLd data={faqPage(FAQ_GROUPS.flatMap((g) => g.items))} />
      <JsonLd data={breadcrumb([{ name: "Câu hỏi thường gặp", path: "/cau-hoi-thuong-gap" }])} />
      <PageHeroShell
        eyebrow="Câu hỏi thường gặp"
        title={
          <>
            Hỏi thẳng, <span className="text-[#0057FF]">trả lời thẳng</span>
          </>
        }
        description="Những điều doanh nghiệp, đối tác và ứng viên hay hỏi trước khi làm việc với LATIO."
      />
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          {FAQ_GROUPS.map((g) => (
            <section key={g.name} id={slugify(g.name)} className="grid scroll-mt-24 gap-5 lg:grid-cols-12 lg:gap-10">
              <h2 className="font-display text-2xl font-extrabold text-[#111317] lg:col-span-4">{g.name}</h2>
              <div className="border-t border-[#111317] lg:col-span-8">
                {g.items.map((f) => (
                  <details key={f.q} className="group border-b border-[#E2E4E9]">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-base font-bold text-[#111317] hover:text-[#0057FF] [&::-webkit-details-marker]:hidden">
                      <h3 className="font-sans text-base font-bold">{f.q}</h3>
                      <ChevronDown className="mt-0.5 h-5 w-5 shrink-0 text-[#0057FF] transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="pb-6 pr-6 text-base leading-relaxed text-[#374151]">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <p className="rounded-2xl bg-[#F6F6F3] p-6 text-base leading-relaxed text-[#374151]">
            Chưa thấy câu của bạn? Nhắn{" "}
            <a href={COMPANY_INFO.zaloUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0057FF] hover:underline">
              Zalo {COMPANY_INFO.hotlines[0]}
            </a>{" "}
            hoặc{" "}
            <Link href="/lien-he" className="font-bold text-[#0057FF] hover:underline">
              gửi câu hỏi tại trang Liên hệ
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
