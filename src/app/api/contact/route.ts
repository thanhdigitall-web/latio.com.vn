import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { DIVISIONS } from "@/data/ecosystem";

export const runtime = "nodejs";

const DEFAULT_RECIPIENT = "latiogroup@gmail.com";

interface ContactPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  company?: string;
  budget?: string;
  message?: string;
  divisions?: string[];
  sourceUrl?: string;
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

    const fullName = (body.fullName ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const company = (body.company ?? "").trim();
    const budget = (body.budget ?? "").trim();
    const message = (body.message ?? "").trim();
    const sourceUrl = (body.sourceUrl ?? "").trim();
    const divisions = Array.isArray(body.divisions)
      ? body.divisions.filter((s): s is string => typeof s === "string" && s.length > 0)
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

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        {
          ok: false,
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
                )}</td>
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

    // Option 1: Gmail / Custom SMTP via Nodemailer (recommended)
    const smtpPass = process.env.SMTP_PASS;
    const smtpUser = process.env.SMTP_USER || toEmail;

    if (smtpPass) {
      const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
      const smtpPort = Number(process.env.SMTP_PORT || 465);
      const smtpSecure =
        process.env.SMTP_SECURE !== undefined
          ? process.env.SMTP_SECURE === "true"
          : smtpPort === 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Website LATIO (latio.com.vn)" <${smtpUser}>`,
        to: toEmail,
        replyTo: email || undefined,
        subject,
        text: plainText,
        html,
      });

      return NextResponse.json({
        ok: true,
        provider: "smtp",
        recipient: toEmail,
      });
    }

    // Option 2: Resend HTTP API (if RESEND_API_KEY is configured)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendFrom =
        process.env.RESEND_FROM || "LATIO Website <onboarding@resend.dev>";
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [toEmail],
          reply_to: email || undefined,
          subject,
          text: plainText,
          html,
        }),
      });

      if (!resendRes.ok) {
        const errBody = await resendRes.text();
        console.error("[/api/contact] Resend error:", errBody);
        return NextResponse.json(
          {
            ok: false,
            error: "Không thể gửi email qua dịch vụ Resend. Vui lòng thử lại.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        recipient: toEmail,
      });
    }

    // Neither SMTP_PASS nor RESEND_API_KEY configured yet
    console.warn(
      "[/api/contact] Mail credentials missing (SMTP_PASS or RESEND_API_KEY). Lead payload logged on server:",
      { fullName, phone, email, company, divisionLabels, budget }
    );

    return NextResponse.json(
      {
        ok: false,
        code: "MAIL_NOT_CONFIGURED",
        error:
          "Hệ thống nhận yêu cầu trực tuyến đang bảo trì. Anh/chị vui lòng gọi hoặc nhắn Zalo hotline 0868 651 224, hoặc bấm gửi qua email bên dưới - LATIO sẽ phản hồi ngay.",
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
