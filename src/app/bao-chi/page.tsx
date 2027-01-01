import type { Metadata } from "next";
import { Download } from "lucide-react";
import { CopyText } from "@/components/CopyText";
import { PageHeroShell } from "@/components/MotionPrimitives";
import { COMPANY_FACTS, COMPANY_INFO } from "@/data/corporate";
import { breadcrumb, JsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Báo chí & Thương hiệu LATIO",
  description:
    "Tư liệu cho báo chí và đối tác: giới thiệu ngắn, giới thiệu đầy đủ, logo, màu thương hiệu, cách viết tên và đầu mối liên hệ của Công ty LATIO.",
  path: "/bao-chi",
});

const SHORT =
  "LATIO là công ty truyền thông và công nghệ tại Đà Nẵng, thành lập năm 2020, cung cấp dịch vụ marketing, đào tạo, sự kiện, công nghệ, sản xuất hình ảnh và thiết kế thương hiệu.";
const LONG =
  "Công ty TNHH Truyền thông và Công nghệ LATIO được thành lập năm 2020 tại Đà Nẵng. Từ một nhóm dịch vụ thiết kế và quản trị fanpage, LATIO phát triển thành hệ sinh thái sáu mảng: LATIO Agency (latio.vn), LATIO Academy (latioacademy.com), LATIO Event, LATIO Tech & AI, LATIO Media & Studio và LATIO Branding & Design. Công ty đã đồng hành cùng hơn 100 doanh nghiệp thuộc hơn 20 ngành nghề tại Đà Nẵng, Huế, Hội An và nhiều tỉnh thành. Nhà sáng lập kiêm CEO là ông Lê Văn Thạnh.";
const EN =
  "LATIO is a media and technology company based in Da Nang, Vietnam. Founded in 2020, it operates six divisions covering digital marketing, training, events, technology and AI, media production, and brand design.";

const COLORS = [
  { name: "Xanh LATIO", hex: "#0057FF", text: "text-white" },
  { name: "Xanh navy", hex: "#002070", text: "text-white" },
  { name: "Than", hex: "#111317", text: "text-white" },
  { name: "Nền giấy", hex: "#F6F6F3", text: "text-[#111317]" },
];

export default function PressPage() {
  return (
    <div>
      <JsonLd data={breadcrumb([{ name: "Báo chí & Thương hiệu", path: "/bao-chi" }])} />
      <PageHeroShell
        eyebrow="Báo chí & Thương hiệu"
        title={
          <>
            Tư liệu chính thức <span className="text-[#0057FF]">về LATIO</span>
          </>
        }
        description="Dành cho phóng viên, đối tác và ban tổ chức sự kiện cần viết hoặc đặt logo LATIO. Phần giới thiệu được dùng nguyên văn, logo dùng theo hướng dẫn bên dưới."
      />
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#111317] sm:text-3xl">Giới thiệu công ty</h2>
            <div className="mt-6 divide-y divide-[#E2E4E9] border-y border-[#E2E4E9]">
              {[
                ["Bản ngắn", SHORT, "vi"],
                ["Bản đầy đủ", LONG, "vi"],
                ["Tiếng Anh", EN, "en"],
              ].map(([name, text, lang]) => (
                <div key={name} className="grid gap-2 py-6 lg:grid-cols-12 lg:gap-8">
                  <div className="flex items-center justify-between lg:col-span-3 lg:block">
                    <h3 className="font-display text-lg font-extrabold text-[#111317]">{name}</h3>
                    <CopyText text={text} />
                  </div>
                  <p lang={lang} className="text-base leading-relaxed text-[#374151] lg:col-span-9">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#111317] sm:text-3xl">Logo</h2>
              <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#E2E4E9]">
                <div className="flex aspect-square items-center justify-center bg-white p-8">
                  <img src="/images/latio-logo-mark.png" alt="Biểu tượng LATIO trên nền trắng" width={420} height={377} className="w-28" />
                </div>
                <div className="flex aspect-square items-center justify-center bg-[#111317] p-8">
                  <img src="/images/latio-logo-mark.png" alt="Biểu tượng LATIO trên nền tối" width={420} height={377} className="w-28" />
                </div>
              </div>
              <a
                href="/images/latio-logo-mark.png"
                download="LATIO-logo.png"
                className="mt-4 inline-flex items-center gap-2 py-2 text-sm font-bold text-[#0057FF] hover:underline"
              >
                <Download className="h-4 w-4" />
                Tải biểu tượng PNG nền trong suốt
              </a>
              <p className="mt-1 text-sm leading-relaxed text-[#555B66]">
                Cần file in khổ lớn, gửi email cho LATIO kèm kích thước và hạn nộp.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#111317] sm:text-3xl">Màu</h2>
              <ul className="mt-6 grid grid-cols-2 gap-3">
                {COLORS.map((c) => (
                  <li
                    key={c.hex}
                    className={`flex h-28 flex-col justify-end rounded-2xl border border-black/10 p-4 ${c.text}`}
                    style={{ backgroundColor: c.hex }}
                  >
                    <span className="text-sm font-bold">{c.name}</span>
                    <span className="font-mono text-sm">{c.hex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#111317] sm:text-3xl">Cách viết tên</h2>
              <ul className="mt-5 space-y-3 text-base leading-relaxed text-[#374151]">
                <li>Viết hoa toàn bộ: LATIO. Không viết Latio hay La Tio.</li>
                <li>Tên pháp lý: {COMPANY_INFO.legalName}.</li>
                <li>Gọi đúng tên mảng: LATIO Agency, LATIO Academy, LATIO Event.</li>
                <li>Không kéo méo, đổi màu biểu tượng hoặc đặt trên nền rối.</li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#111317] sm:text-3xl">Số liệu được trích dẫn</h2>
              <dl className="mt-5 divide-y divide-[#F0F1F4]">
                {COMPANY_FACTS.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-base text-[#374151]">{f.label}</dt>
                    <dd className="font-display text-lg font-extrabold text-[#111317]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="rounded-2xl bg-[#111317] p-7 text-white sm:p-9">
            <h2 className="font-display text-2xl font-extrabold">Liên hệ báo chí</h2>
            <p className="mt-2.5 text-base leading-relaxed text-neutral-300">
              Email{" "}
              <a className="font-bold text-white underline" href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent("[Báo chí] ")}`}>
                {COMPANY_INFO.email}
              </a>
              , tiêu đề ghi rõ tên cơ quan và hạn phản hồi. Việc gấp gọi{" "}
              <a className="font-bold text-white underline" href="tel:0868651224">
                {COMPANY_INFO.hotlines[0]}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
