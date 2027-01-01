"use client";

import { Printer } from "lucide-react";
import { track } from "@/lib/track";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => {
        track("profile_print");
        window.print();
      }}
      className="inline-flex items-center gap-2 rounded-lg bg-[#111317] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0057FF]"
    >
      <Printer className="h-4 w-4" />
      Tải hồ sơ dạng PDF
    </button>
  );
}
