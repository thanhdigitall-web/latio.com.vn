/** Ghi sự kiện chuyển đổi. Không có GTM thì hàm chạy im lặng, không lỗi. */
export type ConversionEvent =
  | "lead_submit"
  | "lead_fallback"
  | "call_click"
  | "zalo_click"
  | "diagnosis_complete"
  | "profile_print";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: ConversionEvent, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}

export interface LeadSource {
  landing: string;
  referrer: string;
  utm: string;
}

const KEY = "latio_nguon";

/** Lưu nguồn khách ở lần vào đầu tiên của phiên, để Sale biết khách đến từ đâu. */
export function rememberSource() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
      .map((k) => (params.get(k) ? `${k.slice(4)}=${params.get(k)}` : ""))
      .filter(Boolean)
      .join(", ");
    const source: LeadSource = {
      landing: window.location.pathname,
      referrer: document.referrer ? new URL(document.referrer).hostname : "",
      utm,
    };
    sessionStorage.setItem(KEY, JSON.stringify(source));
  } catch {
    // Trình duyệt chặn lưu trữ: bỏ qua, form vẫn gửi được.
  }
}

export function readSource(): LeadSource | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as LeadSource) : null;
  } catch {
    return null;
  }
}

const DIAG = "latio_chan_doan";

export interface SavedDiagnosis {
  summary: string;
  divisions: string[];
}

export function saveDiagnosis(d: SavedDiagnosis) {
  try {
    sessionStorage.setItem(DIAG, JSON.stringify(d));
  } catch {
    // Không lưu được thì khách tự nhập nội dung.
  }
}

export function readDiagnosis(): SavedDiagnosis | null {
  try {
    const raw = sessionStorage.getItem(DIAG);
    return raw ? (JSON.parse(raw) as SavedDiagnosis) : null;
  } catch {
    return null;
  }
}
