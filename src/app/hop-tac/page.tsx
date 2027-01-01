import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHeroShell } from "@/components/MotionPrimitives";
import { COMPANY_INFO } from "@/data/corporate";
import { PARTNER_MODELS } from "@/data/operating";
import { breadcrumb, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Hợp tác & Đầu tư cùng LATIO",
  description:
    "Năm hình thức hợp tác với Công ty LATIO tại Đà Nẵng: sản xuất cho agency, giới thiệu khách hàng, đào tạo, nhà trường và đồng đầu tư. Gửi đề nghị trực tuyến.",
  path: "/hop-tac",
});

export default function PartnersPage() {
  return (
    <div>
      <JsonLd data={breadcrumb([{ name: "Hợp tác & Đầu tư", path: "/hop-tac" }])} />
      <PageHeroShell
        eyebrow="Hợp tác & Đầu tư"
        title={
          <>
            Cùng làm một việc, <span className="text-[#0057FF]">mỗi bên góp phần mạnh nhất</span>
          </>
        }
        description="LATIO có đội sản xuất, marketing, công nghệ và đào tạo đang chạy hằng ngày. Nếu bạn có khách hàng, chuyên môn, sinh viên hoặc nguồn vốn, đây là năm cách để hai bên bắt đầu."
        rightSlot={
          <nav aria-label="Hình thức hợp tác" className="rounded-2xl border border-[#E2E4E9] bg-white p-3">
            <ul className="divide-y divide-[#F0F1F4]">
              {PARTNER_MODELS.map((m) => (
                <li key={m.id}>
                  <a
                    href={`#${m.id}`}
                    className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 text-sm font-bold text-[#111317] transition-colors hover:text-[#0057FF]"
                  >
                    {m.name}
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#0057FF]" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-[-0.025em] text-[#111317] sm:text-4xl">
            Ai góp gì, ai nhận gì
          </h2>
          <div className="mt-10 border-t border-[#111317]">
            {PARTNER_MODELS.map((m) => (
              <article
                key={m.id}
                id={m.id}
                className="grid scroll-mt-24 gap-6 border-b border-[#E2E4E9] py-9 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-extrabold leading-snug text-[#111317]">{m.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#555B66]">{m.who}</p>
                </div>
                <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                  <div>
                    <dt className="text-sm font-bold text-[#0057FF]">Bạn mang đến</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-[#111317]">{m.youBring}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-bold text-[#0057FF]">LATIO mang đến</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-[#111317]">{m.latioBrings}</dd>
                  </div>
                  <div className="rounded-xl bg-[#F6F6F3] px-5 py-4 sm:col-span-2">
                    <dt className="inline text-sm font-bold text-[#111317]">Bước đầu: </dt>
                    <dd className="inline text-sm leading-relaxed text-[#374151]">{m.start}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gui-de-nghi" className="scroll-mt-20 bg-[#F6F6F3] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-[#111317] sm:text-4xl">
              Gửi đề nghị hợp tác
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#555B66]">
              LATIO phản hồi trong {COMPANY_INFO.responseTime}. Mọi thỏa thuận về chi phí, phần chia và
              bảo mật đều ghi thành văn bản trước khi bắt đầu.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#6B7280]">
              Nội dung về đầu tư trên trang này chỉ để giới thiệu nhu cầu hợp tác, không phải lời chào
              bán chứng khoán hay huy động vốn từ công chúng.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E2E4E9] bg-white p-6 sm:p-9 lg:col-span-7">
            <ContactForm mode="partner" partnerTypes={PARTNER_MODELS.map((m) => m.name)} />
          </div>
        </div>
      </section>
    </div>
  );
}
