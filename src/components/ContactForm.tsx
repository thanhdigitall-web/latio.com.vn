"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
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
  const [website, setWebsite] = useState(""); // Hidden honeypot anti-spam
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const toggleDivision = (slug: string) => {
    setSelectedDivisions((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          company,
          budget: compact ? undefined : budget,
          message,
          divisions: selectedDivisions,
          sourceUrl:
            typeof window !== "undefined" ? window.location.href : "latio.com.vn",
          website,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Chưa thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc gửi trực tiếp qua email latiogroup@gmail.com."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Không thể kết nối máy chủ gửi mail. Vui lòng thử lại hoặc liên hệ trực tiếp qua hotline/email."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallbackHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `[Tư vấn LATIO] ${fullName || "Khách hàng"}`
  )}&body=${encodeURIComponent(
    `Họ tên: ${fullName}\nSĐT: ${phone}\nEmail: ${email}\nDoanh nghiệp: ${company}\nNội dung: ${message}`
  )}`;

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-extrabold text-[#111317]">
          Đã gửi yêu cầu tư vấn thành công!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#555B66]">
          Cảm ơn <span className="font-semibold text-[#111317]">{fullName}</span>.
          Thông tin của bạn đã được chuyển trực tiếp tới{" "}
          <span className="font-semibold text-[#111317]">
            {COMPANY_INFO.email}
          </span>
          . Đội ngũ LATIO sẽ liên hệ qua số{" "}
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
              setErrorMsg(null);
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
      {/* Hidden Honeypot Anti-Spam Input */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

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

      {errorMsg && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div className="space-y-2">
              <p className="font-semibold leading-relaxed">{errorMsg}</p>
              <a
                href={mailtoFallbackHref}
                className="inline-flex items-center gap-1.5 font-bold text-[#0057FF] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                Mở email gửi trực tiếp tới {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#111317] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0057FF] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Đang gửi yêu cầu...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Gửi yêu cầu tư vấn
          </>
        )}
      </button>
    </form>
  );
}
