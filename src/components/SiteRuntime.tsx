"use client";

import { useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/corporate";
import { rememberSource, track } from "@/lib/track";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/** Chạy trên mọi trang: ghi nguồn khách, đo nút gọi/Zalo, nạp GTM khi có cấu hình. */
export function SiteRuntime() {
  useEffect(() => {
    rememberSource();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("call_click", { page: window.location.pathname });
      if (href.includes("zalo.me")) track("zalo_click", { page: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GTM_ID) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}

/** Thanh liên hệ cố định trên điện thoại. Ẩn ở trang đã có form làm nội dung chính. */
export function MobileContactBar() {
  const pathname = usePathname();
  if (pathname === "/lien-he" || pathname === "/chan-doan") return null;
  const phone = COMPANY_INFO.hotlines[0];
  return (
    <div className="no-print sticky bottom-0 z-40 grid grid-cols-3 border-t border-[#E2E4E9] bg-white pb-[env(safe-area-inset-bottom)] text-sm font-bold text-[#111317] lg:hidden">
      <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex h-14 items-center justify-center gap-2">
        <Phone className="h-4 w-4 text-[#0057FF]" />
        Gọi
      </a>
      <a
        href={COMPANY_INFO.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 items-center justify-center gap-2 border-x border-[#E2E4E9]"
      >
        <MessageCircle className="h-4 w-4 text-[#0057FF]" />
        Zalo
      </a>
      <Link href="/lien-he" className="flex h-14 items-center justify-center bg-[#0057FF] text-white">
        Tư vấn
      </Link>
    </div>
  );
}
