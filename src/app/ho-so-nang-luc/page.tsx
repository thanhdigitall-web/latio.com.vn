import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { CASE_STUDIES, COMPANY_FACTS, COMPANY_INFO, CORE_VALUES } from "@/data/corporate";
import { DIVISIONS } from "@/data/ecosystem";
import { PROCESS_STEPS } from "@/data/operating";
import { breadcrumb, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Hồ sơ năng lực Công ty LATIO",
  description:
    "Hồ sơ năng lực Công ty TNHH Truyền thông và Công nghệ LATIO: thông tin pháp lý, sáu mảng dịch vụ, dự án có số liệu, quy trình làm việc. Xem trực tuyến hoặc tải PDF.",
  path: "/ho-so-nang-luc",
});

const H2 = "font-display text-2xl font-extrabold tracking-[-0.02em] text-[#111317] sm:text-3xl";

export default function ProfilePage() {
  const measured = CASE_STUDIES.filter((c) => c.results?.length);
  const others = CASE_STUDIES.filter((c) => !c.results?.length);
  const legal: [string, string][] = [
    ["Tên doanh nghiệp", COMPANY_INFO.legalName],
    ["Mã số thuế", COMPANY_INFO.taxId],
    ["Người đứng đầu", `${COMPANY_INFO.founder}, ${COMPANY_INFO.founderTitle}`],
    ["Trụ sở", COMPANY_INFO.headquarters],
    ["Khu vực phục vụ", COMPANY_INFO.serviceArea],
    ["Giờ làm việc", COMPANY_INFO.workingHours],
    ["Hotline / Zalo", COMPANY_INFO.hotlines.join(" - ")],
    ["Email", COMPANY_INFO.email],
  ];
  return (
    <div className="bg-white">
      <JsonLd data={breadcrumb([{ name: "Hồ sơ năng lực", path: "/ho-so-nang-luc" }])} />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 print:max-w-none print:p-0">
        <header className="border-b-4 border-[#0057FF] pb-9">
          <img src="/images/latio-logo-mark.png" alt="Logo LATIO" width={420} height={377} className="h-16 w-auto" />
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-[-0.03em] text-[#111317] sm:text-5xl">
            Hồ sơ năng lực
          </h1>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-[#374151]">
            {COMPANY_INFO.legalName} thành lập năm {COMPANY_INFO.foundedYear} tại Đà Nẵng, cung cấp dịch
            vụ marketing, đào tạo, sự kiện, công nghệ, sản xuất hình ảnh và thiết kế thương hiệu cho
            doanh nghiệp miền Trung và cả nước.
          </p>
          <div className="no-print mt-7 flex flex-wrap items-center gap-4">
            <PrintButton />
            <Link href="/lien-he" className="text-sm font-bold text-[#0057FF] hover:underline">
              Yêu cầu hồ sơ theo ngành của bạn
            </Link>
          </div>
          <p className="no-print mt-3 text-sm text-[#6B7280]">
            Trong cửa sổ in, chọn máy in là &quot;Lưu dưới dạng PDF&quot;.
          </p>
        </header>

        <section className="avoid-break py-10">
          <h2 className={H2}>LATIO qua con số</h2>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-5 print:grid-cols-5">
            {COMPANY_FACTS.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 text-sm leading-snug text-[#555B66]">{f.label}</dt>
                <dd className="font-display text-3xl font-extrabold text-[#0057FF]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="avoid-break border-t border-[#E2E4E9] py-10">
          <h2 className={H2}>Thông tin doanh nghiệp</h2>
          <dl className="mt-6 grid gap-x-10 sm:grid-cols-2 print:grid-cols-2">
            {legal.map(([k, v]) => (
              <div key={k} className="border-b border-[#F0F1F4] py-3">
                <dt className="text-sm text-[#6B7280]">{k}</dt>
                <dd className="mt-0.5 text-base font-semibold text-[#111317]">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-[#E2E4E9] py-10">
          <h2 className={H2}>Sáu mảng dịch vụ</h2>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 print:grid-cols-2">
            {DIVISIONS.map((d) => (
              <article key={d.id} className="avoid-break">
                <h3 className="font-display text-lg font-extrabold text-[#111317]">
                  <Link href={`/he-sinh-thai/${d.slug}`} className="hover:text-[#0057FF]">
                    {d.name}
                  </Link>
                </h3>
                <ul className="mt-2 space-y-1.5 text-base leading-relaxed text-[#374151]">
                  {d.services.map((s) => (
                    <li key={s.title} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0057FF]" />
                      {s.title}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#E2E4E9] py-10">
          <h2 className={H2}>Dự án có số liệu</h2>
          <div className="mt-6 space-y-6">
            {measured.map((c) => (
              <article key={c.id} className="avoid-break rounded-2xl border border-[#E2E4E9] p-5 sm:p-6">
                <h3 className="font-display text-xl font-extrabold text-[#111317]">
                  <Link href={`/du-an/${c.slug}`} className="hover:text-[#0057FF]">
                    {c.client}
                  </Link>
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#374151]">{c.summary}</p>
                <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 print:grid-cols-4">
                  {c.results!.map((r) => (
                    <div key={r.label} className="flex flex-col-reverse justify-end">
                      <dt className="text-sm leading-snug text-[#555B66]">{r.label}</dt>
                      <dd className="font-display text-xl font-extrabold text-[#0057FF]">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-sm text-[#6B7280]">
                  {c.resultPeriod}. Nguồn: {c.resultSource}.
                </p>
              </article>
            ))}
          </div>
          <p className="mt-7 text-base leading-relaxed text-[#374151]">
            <span className="font-bold text-[#111317]">Dự án khác: </span>
            {others.map((c) => c.client).join(", ")}.
          </p>
        </section>

        <section className="border-t border-[#E2E4E9] py-10">
          <h2 className={H2}>Cách làm việc</h2>
          <ol className="mt-6 space-y-4">
            {PROCESS_STEPS.map((p, i) => (
              <li key={p.name} className="avoid-break flex gap-4 text-base leading-relaxed text-[#374151]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0057FF] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p>
                  <span className="font-bold text-[#111317]">{p.name}. </span>
                  {p.doing}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="avoid-break border-t border-[#E2E4E9] py-10">
          <h2 className={H2}>Nguyên tắc</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 print:grid-cols-2">
            {CORE_VALUES.map((v) => (
              <div key={v.code}>
                <dt className="font-display text-lg font-extrabold text-[#111317]">{v.title}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-[#374151]">{v.description}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
