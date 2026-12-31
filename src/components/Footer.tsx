import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { DIVISIONS } from "@/data/ecosystem";
import { COMPANY_INFO } from "@/data/corporate";
import { LatioLogo } from "./LatioLogo";

const FOOTER_NAV = [
  {
    name: "Công ty",
    links: [
      { href: "/ve-latio", label: "Về LATIO" },
      { href: "/ho-so-nang-luc", label: "Hồ sơ năng lực" },
      { href: "/du-an", label: "Dự án" },
      { href: "/hop-tac", label: "Hợp tác & Đầu tư" },
      { href: "/tuyen-dung", label: "Tuyển dụng" },
      { href: "/tin-tuc", label: "Tin tức" },
      { href: "/bao-chi", label: "Báo chí & Thương hiệu" },
    ],
  },
  {
    name: "Khách hàng",
    links: [
      { href: "/chan-doan", label: "Chẩn đoán marketing" },
      { href: "/quy-trinh", label: "Quy trình làm việc" },
      { href: "/cau-hoi-thuong-gap", label: "Câu hỏi thường gặp" },
      { href: "/blog", label: "Blog" },
      { href: "/lien-he", label: "Liên hệ" },
    ],
  },
];

const SOCIALS = [
  { href: COMPANY_INFO.socials.facebook, label: "Facebook" },
  { href: COMPANY_INFO.socials.instagram, label: "Instagram" },
  { href: COMPANY_INFO.socials.youtube, label: "YouTube" },
  { href: COMPANY_INFO.socials.tiktok, label: "TikTok" },
];

export function Footer() {
  return (
    <footer className="no-print border-t border-white/10 bg-[#111317] text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Column 1: Company Info */}
          <div className="space-y-6 lg:col-span-4">
            <Link href="/" aria-label="Công ty LATIO" className="block">
              <LatioLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400">
              {COMPANY_INFO.legalName} - Hệ sinh thái đa dịch vụ tích hợp Truyền
              thông, Digital Marketing, Đào tạo Thực chiến, Tổ chức Sự kiện,
              Công nghệ, Sản xuất Media và Thiết kế Thương hiệu.
            </p>
            <div className="space-y-3 pt-1 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                <span className="text-neutral-300">
                  {COMPANY_INFO.headquarters}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {COMPANY_INFO.hotlines.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="font-semibold text-white transition-colors hover:text-[#60A5FA]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                <span className="text-neutral-400">
                  {COMPANY_INFO.workingHours}
                </span>
              </div>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {SOCIALS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1.5 font-semibold text-neutral-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Ecosystem */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
              Hệ sinh thái Dịch vụ
            </h3>
            <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {DIVISIONS.map((division) => (
                <li
                  key={division.id}
                  className="flex items-center justify-between gap-2 py-3"
                >
                  <Link
                    href={`/he-sinh-thai/${division.slug}`}
                    className="flex items-center gap-2.5 text-sm font-medium text-neutral-200 transition-colors hover:text-white"
                  >
                    <span className="font-display text-xs font-bold text-[#3B82F6]">
                      {division.code}
                    </span>
                    <span>{division.name}</span>
                  </Link>
                  {division.externalUrl ? (
                    <a
                      href={division.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-400 transition-colors hover:text-white"
                    >
                      {division.domainLabel}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-[0.8125rem] text-neutral-400">
                      {division.domainLabel}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company Navigation & Contact Box */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div className="grid grid-cols-2 gap-6">
              {FOOTER_NAV.map((group) => (
                <div key={group.name}>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                    {group.name}
                  </h3>
                  <ul className="mt-4 text-sm">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-block py-1.5 text-neutral-400 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-white/15 bg-white/[0.03] p-5">
              <p className="font-display text-sm font-bold text-white">
                Trao đổi trực tiếp về dự án của bạn
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                Đội ngũ LATIO sẵn sàng đề xuất giải pháp thực tế, phù hợp mục
                tiêu kinh doanh và ngân sách doanh nghiệp.
              </p>
              <Link
                href="/lien-he"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0057FF] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1D6BFF]"
              >
                Gửi yêu cầu tư vấn
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName} (
            {COMPANY_INFO.domain}). Mã số thuế: {COMPANY_INFO.taxId}.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/chinh-sach-bao-mat" className="py-2 hover:text-neutral-300">
              Chính sách bảo mật
            </Link>
            <Link href="/dieu-khoan-su-dung" className="py-2 hover:text-neutral-300">
              Điều khoản
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
