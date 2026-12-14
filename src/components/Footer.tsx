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

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111317] text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Column 1: Company Info */}
          <div className="space-y-6 lg:col-span-4">
            <Link href="/" aria-label="Công ty LATIO">
              <LatioLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400">
              {COMPANY_INFO.legalName} — Hệ sinh thái đa dịch vụ tích hợp Truyền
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
                    <span className="text-[0.8125rem] text-neutral-500">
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
              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                  Về Công ty
                </h3>
                <ul className="mt-5 space-y-3 text-sm">
                  <li>
                    <Link
                      href="/ve-latio"
                      className="text-neutral-400 transition-colors hover:text-white"
                    >
                      Giới thiệu Công ty LATIO
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/he-sinh-thai"
                      className="text-neutral-400 transition-colors hover:text-white"
                    >
                      Hệ sinh thái Dịch vụ
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/du-an"
                      className="text-neutral-400 transition-colors hover:text-white"
                    >
                      Dự án Thực hiện
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/tin-tuc"
                      className="text-neutral-400 transition-colors hover:text-white"
                    >
                      Tin tức & Góc nhìn
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/blog"
                      className="text-neutral-400 transition-colors hover:text-white"
                    >
                      Blog LATIO
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/tuyen-dung"
                      className="text-neutral-400 transition-colors hover:text-white"
                    >
                      Tuyển dụng
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                  Kết nối Nhanh
                </h3>
                <ul className="mt-5 space-y-3 text-sm">
                  <li>
                    <a
                      href="https://latio.vn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-white"
                    >
                      latio.vn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://latioacademy.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-white"
                    >
                      latioacademy.com
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/he-sinh-thai/latio-event"
                      className="text-neutral-400 transition-colors hover:text-white"
                    >
                      LATIO Event
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/lien-he"
                      className="text-neutral-400 transition-colors hover:text-white"
                    >
                      Liên hệ Hợp tác
                    </Link>
                  </li>
                </ul>
              </div>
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

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName} (
            {COMPANY_INFO.domain}).
          </p>
          <div className="flex items-center gap-6">
            <span>Đà Nẵng, Việt Nam</span>
            <Link href="/lien-he" className="hover:text-neutral-300">
              Liên hệ
            </Link>
            <Link href="/sitemap.xml" className="hover:text-neutral-300">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
