"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { DIVISIONS } from "@/data/ecosystem";
import { COMPANY_INFO } from "@/data/corporate";
import { readDiagnosis, readSource, track } from "@/lib/track";

interface ContactFormProps {
  defaultDivision?: string;
  compact?: boolean;
  /** "partner": form hợp tác, ẩn phần chọn dịch vụ và ngân sách. */
  mode?: "service" | "partner";
  partnerTypes?: string[];
}

const FIELD =
  "w-full rounded-lg border border-[#D8DBE2] bg-white px-4 py-3 text-base text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/15 sm:text-sm";
const LABEL = "mb-1.5 block text-sm font-semibold text-[#111317]";

const divisionLabel = (slug: string) =>
  slug === "integrated"
    ? "Gói Phối hợp Đa dịch vụ"
    : (DIVISIONS.find((d) => d.slug === slug)?.name ?? slug);

export function ContactForm({
  defaultDivision,
  compact = false,
  mode = "service",
  partnerTypes = [],
}: ContactFormProps) {
  const isPartner = mode === "partner";
  const fid = useId();
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>(
    isPartner ? ["partner"] : defaultDivision ? [defaultDivision] : ["latio-agency"]
  );
  const [partnerType, setPartnerType] = useState(partnerTypes[0] ?? "");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("Cần tư vấn đề xuất phù hợp");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Bẫy bot, người thật không thấy
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [undelivered, setUndelivered] = useState(false);
  const [copied, setCopied] = useState(false);

  // Khách vừa làm bài chẩn đoán: điền sẵn kết quả để không phải kể lại từ đầu.
  useEffect(() => {
    if (isPartner) return;
    const saved = readDiagnosis();
    if (!saved) return;
    setMessage((current) => current || saved.summary);
    if (!defaultDivision && saved.divisions.length) {
      setSelectedDivisions(saved.divisions);
    }
  }, [isPartner, defaultDivision]);

  const toggleDivision = (slug: string) => {
    setSelectedDivisions((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const fullMessage =
    isPartner && partnerType ? `Hình thức hợp tác: ${partnerType}\n${message}` : message;

  const requestText = [
    isPartner ? "Đề nghị hợp tác từ latio.com.vn" : "Yêu cầu tư vấn từ latio.com.vn",
    `Họ tên: ${fullName}`,
    `SĐT/Zalo: ${phone}`,
    email && `Email: ${email}`,
    company && `Doanh nghiệp: ${company}`,
    !isPartner && `Quan tâm: ${selectedDivisions.map(divisionLabel).join(", ")}`,
    fullMessage && `Nội dung: ${fullMessage}`,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setUndelivered(false);
    setCopied(false);

    const fallback = () => {
      setUndelivered(true);
      track("lead_fallback", { form: mode, page: window.location.pathname });
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          company,
          budget: compact || isPartner ? undefined : budget,
          message: fullMessage,
          divisions: selectedDivisions,
          sourceUrl: window.location.href,
          source: readSource(),
          website,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (res.ok && data.ok) {
        track("lead_submit", { form: mode, page: window.location.pathname });
        setSubmitted(true);
      } else if (res.status === 400) {
        // Sai thông tin nhập: để khách sửa. Còn lại chuyển sang đường dự phòng.
        setErrorMsg(data.error || "Vui lòng kiểm tra lại thông tin.");
      } else {
        fallback();
      }
    } catch {
      fallback();
    } finally {
      setSubmitting(false);
    }
  };

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(requestText);
      setCopied(true);
    } catch {
      setErrorMsg("Trình duyệt không cho sao chép. Vui lòng gửi bằng email hoặc gọi hotline.");
    }
  };

  const phoneHref = `tel:${COMPANY_INFO.hotlines[0].replace(/\s/g, "")}`;
  const mailHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `[latio.com.vn] ${isPartner ? "Đề nghị hợp tác" : "Yêu cầu tư vấn"} - ${fullName || "Khách hàng"}`
  )}&body=${encodeURIComponent(requestText)}`;

  if (submitted) {
    return (
      <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-extrabold text-[#111317]">
          LATIO đã nhận được yêu cầu
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#555B66]">
          Cảm ơn <span className="font-semibold text-[#111317]">{fullName}</span>. Đội ngũ LATIO sẽ
          liên hệ qua số <span className="font-semibold text-[#111317]">{phone}</span> trong{" "}
          {COMPANY_INFO.responseTime}.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a href={phoneHref} className="rounded-lg bg-[#111317] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0057FF]">
            Gọi ngay: {COMPANY_INFO.hotlines[0]}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage("");
            }}
            className="rounded-lg border border-[#D4D7DF] bg-white px-5 py-2.5 text-sm font-bold text-[#111317] hover:bg-[#F6F6F3]"
          >
            Gửi thêm yêu cầu khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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

      {isPartner ? (
        partnerTypes.length > 0 && (
          <div>
            <label htmlFor={`${fid}-type`} className={LABEL}>
              Hình thức hợp tác
            </label>
            <select id={`${fid}-type`} value={partnerType} onChange={(e) => setPartnerType(e.target.value)} className={FIELD}>
              {partnerTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        )
      ) : (
        <fieldset>
          <legend className={LABEL}>Bạn quan tâm đến (chọn một hoặc nhiều)</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[...DIVISIONS.map((d) => d.slug), "integrated"].map((slug) => {
              const active = selectedDivisions.includes(slug);
              return (
                <button
                  key={slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleDivision(slug)}
                  className={`rounded-lg border px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "border-[#0057FF] bg-[#0057FF] text-white"
                      : "border-[#D8DBE2] bg-[#F6F6F3] text-[#111317] hover:border-[#111317] hover:bg-white"
                  }`}
                >
                  {divisionLabel(slug)}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${fid}-name`} className={LABEL}>
            Họ và tên <span className="text-rose-600">*</span>
          </label>
          <input id={`${fid}-name`} type="text" required autoComplete="name" maxLength={120} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Nguyễn Văn An" className={FIELD} />
        </div>
        <div>
          <label htmlFor={`${fid}-phone`} className={LABEL}>
            Số điện thoại / Zalo <span className="text-rose-600">*</span>
          </label>
          <input id={`${fid}-phone`} type="tel" required autoComplete="tel" maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09xx xxx xxx" className={FIELD} />
        </div>
        <div>
          <label htmlFor={`${fid}-email`} className={LABEL}>
            Email
          </label>
          <input id={`${fid}-email`} type="email" autoComplete="email" maxLength={160} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ten@congty.vn" className={FIELD} />
        </div>
        <div>
          <label htmlFor={`${fid}-company`} className={LABEL}>
            {isPartner ? "Đơn vị của bạn" : "Doanh nghiệp / Thương hiệu"}
          </label>
          <input id={`${fid}-company`} type="text" autoComplete="organization" maxLength={160} value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Tên đơn vị" className={FIELD} />
        </div>
      </div>

      {!compact && !isPartner && (
        <div>
          <label htmlFor={`${fid}-budget`} className={LABEL}>
            Ngân sách dự kiến
          </label>
          <select id={`${fid}-budget`} value={budget} onChange={(e) => setBudget(e.target.value)} className={FIELD}>
            <option>Cần tư vấn đề xuất phù hợp</option>
            <option>Dưới 10 triệu / tháng</option>
            <option>10 - 30 triệu / tháng</option>
            <option>Trên 30 triệu / tháng</option>
            <option>Theo dự án, chưa chốt ngân sách</option>
          </select>
        </div>
      )}

      <div>
        <label htmlFor={`${fid}-message`} className={LABEL}>
          {isPartner ? "Bạn mang đến điều gì và mong muốn điều gì?" : "Mục tiêu hoặc nhu cầu cụ thể"}
        </label>
        <textarea
          id={`${fid}-message`}
          rows={compact ? 3 : 5}
          maxLength={4000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            isPartner
              ? "Giới thiệu ngắn về đơn vị, thế mạnh và cách bạn muốn hợp tác..."
              : "Sản phẩm, thời gian muốn triển khai, điều đang vướng..."
          }
          className={FIELD}
        />
      </div>

      {errorMsg && (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-950">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          {errorMsg}
        </div>
      )}

      {undelivered && (
        <div role="alert" className="rounded-xl border border-[#0057FF]/30 bg-[#EEF4FF] p-5 text-[#111317]">
          <p className="font-display text-lg font-extrabold">Còn một bước để yêu cầu đến LATIO</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
            Đường gửi tự động đang gián đoạn. Nội dung bạn nhập vẫn còn nguyên: sao chép rồi dán vào
            Zalo, hoặc gửi bằng email.
          </p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={copyRequest}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0057FF] bg-white px-4 py-3 text-sm font-bold text-[#0057FF]"
            >
              <Copy className="h-4 w-4" />
              {copied ? "Đã sao chép" : "1. Sao chép nội dung"}
            </button>
            <a
              href={COMPANY_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0057FF] px-4 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              2. Mở Zalo và dán
            </a>
            <a href={mailHref} className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#0057FF] hover:underline">
              <Mail className="h-4 w-4" />
              Gửi bằng email
            </a>
            <a href={phoneHref} className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#0057FF] hover:underline">
              <Phone className="h-4 w-4" />
              Gọi {COMPANY_INFO.hotlines[0]}
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#111317] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#0057FF] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {submitting ? "Đang gửi..." : isPartner ? "Gửi đề nghị hợp tác" : "Gửi yêu cầu tư vấn"}
      </button>

      <p className="text-center text-xs leading-relaxed text-[#6B7280]">
        LATIO chỉ dùng thông tin này để liên hệ về yêu cầu của bạn. Xem{" "}
        <Link href="/chinh-sach-bao-mat" className="font-semibold text-[#0057FF] hover:underline">
          chính sách bảo mật
        </Link>
        .
      </p>
    </form>
  );
}
