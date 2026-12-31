"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyText({ text, label = "Sao chép" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          setDone(false);
        }
      }}
      className="inline-flex items-center gap-1.5 py-2 text-sm font-bold text-[#0057FF] hover:underline"
    >
      {done ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {done ? "Đã sao chép" : label}
    </button>
  );
}
