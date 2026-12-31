import type { Metadata } from "next";
import { Be_Vietnam_Pro, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/MotionPrimitives";
import { MobileContactBar, SiteRuntime } from "@/components/SiteRuntime";
import { JsonLd, organizationGraph } from "@/lib/schema";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://latio.com.vn"),
  other: { "facebook-domain-verification": "scncolwp4ofxgmgyfsm45tot4a7ru9" },
  title: {
    default: "LATIO | Hệ sinh thái Đa dịch vụ Truyền thông, Công nghệ & AI",
    template: "%s | LATIO",
  },
  description:
    "Công ty TNHH Truyền thông và Công nghệ LATIO (latio.com.vn) - Hệ sinh thái đa dịch vụ gồm LATIO Agency (latio.vn), LATIO Academy, LATIO Event, LATIO Tech & AI, LATIO Media và LATIO Branding đồng hành tăng trưởng cùng doanh nghiệp.",
  keywords: [
    "LATIO",
    "Công ty LATIO",
    "latio.com.vn",
    "latio.vn",
    "LATIO Academy",
    "LATIO Event",
    "LATIO Tech AI",
    "Digital Marketing Đà Nẵng",
    "Tổ chức sự kiện Đà Nẵng",
    "AI Marketing Việt Nam",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Công ty LATIO",
    title: "LATIO | Hệ sinh thái Đa dịch vụ Truyền thông, Công nghệ & AI",
    description:
      "Hệ sinh thái 6 đơn vị dịch vụ của Công ty LATIO: LATIO Agency (latio.vn), LATIO Academy, LATIO Event, LATIO Tech & AI, LATIO Media & Studio, LATIO Branding & Design.",
    images: [
      {
        url: "/images/og-latio.jpg",
        width: 1200,
        height: 630,
        alt: "Công ty LATIO - Hệ sinh thái Đa dịch vụ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-latio.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#F6F6F3] text-[#111317] antialiased selection:bg-[#0057FF] selection:text-white">
        <JsonLd data={organizationGraph()} />
        <a
          href="#noi-dung"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-[#0057FF] focus:px-4 focus:py-3 focus:font-bold focus:text-white"
        >
          Đến nội dung chính
        </a>
        <SiteRuntime />
        <ScrollProgress />
        <Navbar />
        <main id="noi-dung" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileContactBar />
      </body>
    </html>
  );
}
