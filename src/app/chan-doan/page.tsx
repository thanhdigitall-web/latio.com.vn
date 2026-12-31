import type { Metadata } from "next";
import { Diagnosis } from "@/components/Diagnosis";
import { PageHeroShell } from "@/components/MotionPrimitives";
import { breadcrumb, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Chẩn đoán marketing miễn phí trong 2 phút",
  description:
    "Trả lời 8 câu hỏi để biết doanh nghiệp đang nghẽn ở nhận diện, nội dung, kéo khách hay chốt khách. Xem kết quả và 3 việc cần làm ngay, không cần để lại số.",
  path: "/chan-doan",
});

export default function DiagnosisPage() {
  return (
    <div>
      <JsonLd data={breadcrumb([{ name: "Chẩn đoán marketing", path: "/chan-doan" }])} />
      <PageHeroShell title="Chẩn đoán">
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#111317] sm:text-5xl">
          Marketing của bạn đang <span className="text-[#0057FF]">nghẽn ở đâu?</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#555B66] sm:text-lg">
          8 câu hỏi, khoảng 2 phút. Xem kết quả ngay, không cần để lại số điện thoại.
        </p>
      </PageHeroShell>
      <section className="bg-[#F6F6F3] py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Diagnosis />
        </div>
      </section>
    </div>
  );
}
