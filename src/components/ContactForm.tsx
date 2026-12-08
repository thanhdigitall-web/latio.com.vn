"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { DIVISIONS } from "@/data/ecosystem";
import { COMPANY_INFO } from "@/data/corporate";

interface ContactFormProps {
  defaultDivision?: string;
  compact?: boolean;
}

export function ContactForm({
  defaultDivision,
  compact = false,
}: ContactFormProps) {
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>(
    defaultDivision ? [defaultDivision] : ["latio-agency"]
  );
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("Cần tư vấn đề xuất phù hợp");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleDivision = (slug: string) => {
    setSelectedDivisions((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-extrabold text-[#111317]">
          Đã ghi nhận yêu cầu hợp tác!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#555B66]">
          Cảm ơn <span className="font-semibold text-[#111317]">{fullName}</span>.
          Bộ phận Kinh doanh Công ty LATIO sẽ liên hệ qua số{" "}
          <span className="font-semibold text-[#111317]">{phone}</span> trong
          vòng 2 giờ làm việc.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:${COMPANY_INFO.hotlines[0].replace(/\s/g, "")}`}
            className="rounded-lg bg-[#111317] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0057FF]"
          >
            Gọi ngay: {COMPANY_INFO.hotlines[0]}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFullName("");
              setCompany("");
              setPhone("");
              setEmail("");
              setMessage("");
            }}
            className="rounded-lg border border-[#D4D7DF] bg-white px-5 py-2.5 text-xs font-bold text-[#111317] hover:bg-[#F6F6F3]"
          >
            Gửi thêm yêu cầu khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#555B66]">
          Mảng dịch vụ bạn quan tâm (chọn một hoặc nhiều)
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          {DIVISIONS.map((div) => {
            const active = selectedDivisions.includes(div.slug);
            return (
              <button
                key={div.slug}
                type="button"
                onClick={() => toggleDivision(div.slug)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "border-[#0057FF] bg-[#0057FF] text-white"
                    : "border-[#D8DBE2] bg-[#F6F6F3] text-[#111317] hover:border-[#111317] hover:bg-white"
                }`}
              >
                {div.name}
                {div.slug === "latio-agency" ? " (latio.vn)" : ""}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => toggleDivision("integrated")}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all ${
              selectedDivisions.includes("integrated")
                ? "border-[#111317] bg-[#111317] text-white"
                : "border-[#D8DBE2] bg-white text-[#111317] hover:border-[#111317]"
            }`}
          >
            Gói Phối hợp Đa dịch vụ
          </button>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-4 ${
          compact ? "sm:grid-cols-2" : "md:grid-cols-2"
        }`}
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#111317]">
            Họ và tên <span className="text-rose-600">*</span>
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nguyễn Văn An"
            className="w-full rounded-lg border border-[#D8DBE2] bg-white px-4 py-3 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#111317]">
            Số điện thoại / Zalo <span className="text-rose-600">*</span>
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09xx xxx xxx"
            className="w-full rounded-lg border border-[#D8DBE2] bg-white px-4 py-3 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#111317]">
            Email doanh nghiệp
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="an.nguyen@company.vn"
            className="w-full rounded-lg border border-[#D8DBE2] bg-white px-4 py-3 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#111317]">
            Tên doanh nghiệp / Thương hiệu
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Công ty / Thương hiệu..."
            className="w-full rounded-lg border border-[#D8DBE2] bg-white px-4 py-3 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
          />
        </div>
      </div>

      {!compact && (
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#111317]">
            Ngân sách dự kiến
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-lg border border-[#D8DBE2] bg-white px-4 py-3 text-sm text-[#111317] focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
          >
            <option>Cần tư vấn đề xuất phù hợp</option>
            <option>Dưới 30 triệu / tháng hoặc dự án</option>
            <option>30 – 100 triệu / dự án</option>
            <option>100 – 300 triệu / chiến dịch</option>
            <option>Hợp đồng đồng hành dài hạn theo năm</option>
          </select>
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#111317]">
          Mô tả mục tiêu hoặc nhu cầu cụ thể
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Chia sẻ ngắn gọn về sản phẩm/dịch vụ, thời gian dự kiến triển khai hoặc nhu cầu cụ thể của bạn..."
          className="w-full rounded-lg border border-[#D8DBE2] bg-white px-4 py-3 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#111317] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0057FF]"
      >
        <Send className="h-4 w-4" />
        Gửi yêu cầu tư vấn
      </button>
    </form>
  );
}
