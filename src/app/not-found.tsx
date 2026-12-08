import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center bg-studio-canvas bg-editorial-grid px-4 py-20 text-center">
      <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#0057FF]">
        404 • Không tìm thấy trang
      </p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-[#111317] sm:text-4xl">
        Trang bạn đang tìm không tồn tại
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#555B66]">
        Đường dẫn có thể đã thay đổi hoặc không còn khả dụng. Vui lòng quay lại
        trang chủ Công ty LATIO.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#111317] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0057FF]"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay về Trang chủ
      </Link>
    </div>
  );
}
