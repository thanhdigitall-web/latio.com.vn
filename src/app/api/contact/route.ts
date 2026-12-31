import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { DIVISIONS } from "@/data/ecosystem";
import { COMPANY_INFO } from "@/data/corporate";

export const runtime = "nodejs";

const DEFAULT_RECIPIENT = COMPANY_INFO.email;

/** Cắt độ dài để không ai nhồi nội dung rác vào email hay webhook. */
const clip = (value: unknown, max: number) =>
  (typeof value === "string" ? value : "").trim().slice(0, max);

/** Chặn gửi dồn dập: tối đa 5 yêu cầu trong 10 phút cho mỗi địa chỉ, trên mỗi máy chủ. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

/** Chấp nhận số Việt Nam (0..., +84...) và số quốc tế có dấu +. */
function validPhone(raw: string): boolean {
  if (!/^[+\d\s().-]+$/.test(raw)) return false;
  const digits = raw.replace(/\D/g, "");
  if (raw.trim().startsWith("+")) return digits.length >= 8 && digits.length <= 15;
  return /^(0\d{9,10}|84\d{9,10})$/.test(digits);
}

interface ContactPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  company?: string;
  budget?: string;
  message?: string;
  divisions?: string[];
  sourceUrl?: string;
  source?: { landing?: string; referrer?: string; utm?: string } | null;
  website?: string; // Honeypot anti-spam field
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveDivisionLabel(slug: string): string {
  if (slug === "partner") return "Hợp tác & Đầu tư";
  if (slug === "integrated") return "Gói Phối hợp Đa dịch vụ";
  const found = DIVISIONS.find((d) => d.slug === slug);
  if (!found) return slug;
  return found.slug === "latio-agency"
    ? `${found.name} (latio.vn)`
    : found.name;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent drop for bots filling the hidden honeypot field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
    if (ip && tooMany(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Yêu cầu của bạn đã gửi nhiều lần trong thời gian ngắn. Vui lòng gọi hoặc nhắn Zalo để được hỗ trợ ngay.",
        },
        { status: 429 }
      );
    }

    const fullName = clip(body.fullName, 120).replace(/[\r\n]+/g, " ");
    const phone = clip(body.phone, 30);
    const email = clip(body.email, 160);
    const company = clip(body.company, 160).replace(/[\r\n]+/g, " ");
    const budget = clip(body.budget, 80);
    const message = clip(body.message, 4000);
    const sourceUrl = clip(body.sourceUrl, 400);
    const visit = [
      clip(body.source?.landing, 200) && `vào web từ trang ${clip(body.source?.landing, 200)}`,
      clip(body.source?.referrer, 120) && `đến từ ${clip(body.source?.referrer, 120)}`,
      clip(body.source?.utm, 300) && `chiến dịch: ${clip(body.source?.utm, 300)}`,
    ]
      .filter(Boolean)
      .join("; ");
    const divisions = Array.isArray(body.divisions)
      ? body.divisions
          .filter((s): s is string => typeof s === "string" && s.length > 0)
          .slice(0, 8)
          .map((s) => s.slice(0, 60))
      : [];

    if (!fullName || !phone) {
      return NextResponse.json(
        {
          ok: false,
          error: "Vui lòng nhập đầy đủ Họ tên và Số điện thoại liên hệ.",
        },
        { status: 400 }
      );
    }

    if (!validPhone(phone)) {
      return NextResponse.json(
        {
          ok: false,
          field: "phone",
          error: "Số điện thoại chưa đúng. Ví dụ: 0868 651 224 hoặc +84 868 651 224.",
        },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        {
          ok: false,
          field: "email",
          error: "Địa chỉ email không đúng định dạng.",
        },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT;
    const divisionLabels =
      divisions.length > 0
        ? divisions.map(resolveDivisionLabel)
        : ["Chưa chọn mảng cụ thể"];

    const submittedAt = new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      dateStyle: "short",
      timeStyle: "medium",
    }).format(new Date());

    const subject = `[LATIO.COM.VN] Yêu cầu tư vấn mới từ ${fullName}${
      company ? ` (${company})` : ""
    }`;

    const plainText = [
      "YÊU CẦU TƯ VẤN MỚI TỪ WEBSITE LATIO.COM.VN",
      "--------------------------------------------------",
      `Họ và tên: ${fullName}`,
      `Số điện thoại / Zalo: ${phone}`,
      `Email: ${email || "(Không cung cấp)"}`,
      `Doanh nghiệp / Thương hiệu: ${company || "(Không cung cấp)"}`,
      `Mảng dịch vụ quan tâm: ${divisionLabels.join(", ")}`,
      `Ngân sách dự kiến: ${budget || "(Chưa chọn)"}`,
      `Trang gửi: ${sourceUrl || "latio.com.vn"}`,
      `Hành trình: ${visit || "(không rõ)"}`,
      `Thời gian gửi: ${submittedAt} (GMT+7)`,
      "",
      "Nội dung chi tiết:",
      message || "(Khách hàng không để lại ghi chú thêm)",
    ].join("\n");

    const html = `
      <div style="margin:0;padding:24px;background-color:#f4f6fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#111317;">
        <div style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e6ef;">
          <div style="background:linear-gradient(135deg,#030817 0%,#0b245e 100%);padding:28px 32px;color:#ffffff;">
            <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#f2d591;font-weight:700;">
              LATIO.COM.VN · THÔNG BÁO LEAD MỚI
            </p>
            <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;font-weight:800;color:#ffffff;">
              Yêu cầu tư vấn từ ${escapeHtml(fullName)}
            </h1>
            <p style="margin:6px 0 0;font-size:12px;color:#cbd5e1;">
              Gửi lúc ${escapeHtml(submittedAt)} (GMT+7)
            </p>
          </div>

          <div style="padding:28px 32px;">
            <div style="margin-bottom:20px;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#64748b;">
                Mảng dịch vụ quan tâm
              </p>
              <div>
                ${divisionLabels
                  .map(
                    (label) =>
                      `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 12px;background:#eef4ff;color:#0057ff;border-radius:999px;font-size:12px;font-weight:700;">${escapeHtml(
                        label
                      )}</span>`
                  )
                  .join("")}
              </div>
            </div>

            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eef0f4;color:#64748b;width:38%;">Họ và tên</td>
                <td style="padding:10px 0;border-bottom:1px solid #eef0f4;font-weight:700;color:#111317;">${escapeHtml(
                  fullName
                )}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eef0f4;color:#64748b;">Số điện thoại / Zalo</td>
                <td style="padding:10px 0;border-bottom:1px solid #eef0f4;font-weight:700;color:#0057ff;">
                  <a href="tel:${escapeHtml(
                    phone.replace(/\s/g, "")
                  )}" style="color:#0057ff;text-decoration:none;">${escapeHtml(
      phone
    )}</a>
                </td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eef0f4;color:#64748b;">Email</td>
                <td style="padding:10px 0;border-bottom:1px solid #eef0f4;color:#111317;">${
                  email
                    ? `<a href="mailto:${escapeHtml(
                        email
                      )}" style="color:#111317;text-decoration:none;">${escapeHtml(
                        email
                      )}</a>`
                    : '<span style="color:#94a3b8;">Không cung cấp</span>'
                }</td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eef0f4;color:#64748b;">Doanh nghiệp</td>
                <td style="padding:10px 0;border-bottom:1px solid #eef0f4;color:#111317;">${
                  company
                    ? escapeHtml(company)
                    : '<span style="color:#94a3b8;">Không cung cấp</span>'
                }</td>
              </tr>
              ${
                budget
                  ? `<tr>
                      <td style="padding:10px 0;border-bottom:1px solid #eef0f4;color:#64748b;">Ngân sách dự kiến</td>
                      <td style="padding:10px 0;border-bottom:1px solid #eef0f4;color:#111317;font-weight:600;">${escapeHtml(
                        budget
                      )}</td>
                    </tr>`
                  : ""
              }
              <tr>
                <td style="padding:10px 0;color:#64748b;">Nguồn trang</td>
                <td style="padding:10px 0;color:#475569;font-size:12px;">${escapeHtml(
                  sourceUrl || "https://latio.com.vn"
                )}${visit ? `<br/>${escapeHtml(visit)}` : ""}</td>
              </tr>
            </table>

            <div style="margin-top:22px;padding:16px 18px;background:#f8fafc;border-left:3px solid #0057ff;border-radius:8px;">
              <p style="margin:0 0 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#64748b;">
                Nội dung yêu cầu
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#1e293b;white-space:pre-line;">${
                message
                  ? escapeHtml(message)
                  : "Khách hàng không để lại ghi chú thêm."
              }</p>
            </div>
          </div>

          <div style="padding:16px 32px;background:#f8fafc;border-top:1px solid #eef0f4;font-size:11px;color:#64748b;text-align:center;">
            Email tự động từ hệ thống website Công ty TNHH Truyền thông và Công nghệ LATIO (latio.com.vn)
          </div>
        </div>
      </div>
    `;

    // Gửi qua mọi kênh đã cấu hình. Chỉ cần một kênh nhận được là lead an toàn.
    const channels: { name: string; run: () => Promise<void> }[] = [];

    const smtpPass = process.env.SMTP_PASS;
    if (smtpPass) {
      channels.push({
        name: "smtp",
        run: async () => {
          const user = process.env.SMTP_USER || toEmail;
          const port = Number(process.env.SMTP_PORT || 465);
          const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || "smtp.gmail.com",
            port,
            secure:
              process.env.SMTP_SECURE !== undefined
                ? process.env.SMTP_SECURE === "true"
                : port === 465,
            auth: { user, pass: smtpPass },
          });
          await transporter.sendMail({
            from: `"Website LATIO (latio.com.vn)" <${user}>`,
            to: toEmail,
            replyTo: email || undefined,
            subject,
            text: plainText,
            html,
          });
        },
      });
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      channels.push({
        name: "resend",
        run: async () => {
          const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: process.env.RESEND_FROM || "LATIO Website <onboarding@resend.dev>",
              to: [toEmail],
              reply_to: email || undefined,
              subject,
              text: plainText,
              html,
            }),
            signal: AbortSignal.timeout(10000),
          });
          if (!res.ok) throw new Error(`Resend ${res.status}`);
        },
      });
    }

    // Webhook tùy chọn: Make, n8n, Lark hoặc Google Apps Script ghi lead vào bảng cho đội Sale.
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      channels.push({
        name: "webhook",
        run: async () => {
          const res = await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              submittedAt,
              fullName,
              phone,
              email,
              company,
              budget,
              services: divisionLabels.join(", "),
              message,
              sourceUrl,
              visit,
            }),
            signal: AbortSignal.timeout(10000),
          });
          if (!res.ok) throw new Error(`Webhook ${res.status}`);
        },
      });
    }

    if (channels.length > 0) {
      const results = await Promise.allSettled(channels.map((c) => c.run()));
      results.forEach((r, i) => {
        if (r.status === "rejected") {
          console.error(`[/api/contact] Kênh ${channels[i].name} lỗi:`, r.reason);
        }
      });
      if (results.some((r) => r.status === "fulfilled")) {
        return NextResponse.json({ ok: true });
      }
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error: "Yêu cầu chưa đến được LATIO.",
        },
        { status: 502 }
      );
    }

    // Chưa cấu hình kênh nào. Không ghi thông tin khách vào log máy chủ.
    console.warn("[/api/contact] Chưa cấu hình SMTP_PASS, RESEND_API_KEY hoặc LEAD_WEBHOOK_URL.");

    return NextResponse.json(
      {
        ok: false,
        code: "MAIL_NOT_CONFIGURED",
        error: "Yêu cầu chưa đến được LATIO.",
      },
      { status: 503 }
    );
  } catch (err) {
    console.error("[/api/contact] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Có lỗi xảy ra khi gửi yêu cầu. Vui lòng thử lại hoặc gọi trực tiếp hotline LATIO.",
      },
      { status: 500 }
    );
  }
}
