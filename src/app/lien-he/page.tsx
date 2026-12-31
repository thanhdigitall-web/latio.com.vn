import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/corporate";
import { ContactForm } from "@/components/ContactForm";
import { PageHeroShell } from "@/components/MotionPrimitives";

export const metadata: Metadata = pageMeta({
  title: "Liên hệ & Hợp tác Doanh nghiệp",
  description:
    "Kết nối với Công ty TNHH Truyền thông và Công nghệ LATIO (latio.com.vn) tại Đà Nẵng để nhận tư vấn marketing, đào tạo, sự kiện, công nghệ và thương hiệu.",
  path: "/lien-he",
});

export default function ContactPage() {
  return (
    <div>
      <PageHeroShell
        eyebrow="Kết nối Công ty LATIO"
        title={
          <>
            Bắt đầu dự án cùng{" "}
            <span className="text-[#0057FF]">Đội ngũ LATIO</span>
          </>
        }
        description="Chọn mảng dịch vụ bạn quan tâm hoặc yêu cầu gói phối hợp đa dịch vụ - bộ phận tư vấn sẽ liên hệ lại kèm đề xuất giải pháp thực tế."
      />

      <section className="bg-[#F6F6F3] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Info Sidebar */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="rounded-2xl bg-[#111317] p-8 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
                  Thông tin Văn phòng
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold">
                  {COMPANY_INFO.legalName}
                </h2>
                <p className="mt-1 text-xs text-neutral-400">
                  Website: {COMPANY_INFO.domain}
                </p>

                <div className="mt-7 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#3B82F6]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Địa chỉ
                      </p>
                      <p className="mt-1 text-neutral-100">
                        {COMPANY_INFO.headquarters}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#3B82F6]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Hotline / Zalo
                      </p>
                      <div className="mt-1 flex flex-wrap gap-3">
                        {COMPANY_INFO.hotlines.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/\s/g, "")}`}
                            className="font-bold text-white hover:text-[#60A5FA]"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#3B82F6]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="mt-1 block text-neutral-100 hover:text-[#60A5FA]"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#3B82F6]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Giờ làm việc
                      </p>
                      <p className="mt-1 text-neutral-200">
                        {COMPANY_INFO.workingHours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-xs font-semibold text-neutral-400">
                    Website trực thuộc:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href="https://latio.vn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0057FF]"
                    >
                      latio.vn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://latioacademy.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0057FF]"
                    >
                      latioacademy.com
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="order-1 rounded-2xl border border-[#E2E4E9] bg-white p-5 sm:p-10 lg:order-2 lg:col-span-7">
              <h2 className="font-display text-2xl font-extrabold text-[#111317]">
                Gửi Yêu cầu Tư vấn
              </h2>
              <p className="mt-1.5 text-sm text-[#555B66]">
                Đội ngũ tư vấn Công ty LATIO sẽ liên hệ trong {COMPANY_INFO.responseTime}.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#555B66]">
                Chưa rõ mình cần gì?{" "}
                <Link href="/chan-doan" className="font-bold text-[#0057FF] hover:underline">
                  Làm bài chẩn đoán 2 phút
                </Link>
                , kết quả sẽ tự điền vào form này. Muốn hợp tác?{" "}
                <Link href="/hop-tac#gui-de-nghi" className="font-bold text-[#0057FF] hover:underline">
                  Gửi đề nghị hợp tác
                </Link>
                .
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
