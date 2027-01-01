# Hệ thống website latio.com.vn

Tài liệu này là bản đồ của website. Đọc trước khi sửa, dù là người hay AI.

## 1. Vai trò của từng website

| Website | Việc chính | Không làm |
|---|---|---|
| latio.com.vn | Mặt tiền công ty: hồ sơ, hệ sinh thái, dự án có số liệu, hợp tác & đầu tư, tuyển dụng, blog | Bảng giá, trang dịch vụ marketing chi tiết, giải pháp theo ngành |
| latio.vn | Bán dịch vụ marketing: bảng giá, trang dịch vụ, giải pháp theo ngành, thư viện tài liệu | Giới thiệu mảng ngoài marketing |
| latioacademy.com | Khóa học, học phí, đăng ký | - |

Không viết trang trùng từ khóa với latio.vn. Cần nói về dịch vụ marketing thì giới thiệu ngắn rồi dẫn liên kết.

## 2. Đường đi của khách

1. **Vào web**: từ Google, AI, blog, mạng xã hội, giới thiệu.
2. **Hiểu và tin**: trang chủ, `/he-sinh-thai/*`, `/du-an/*`, `/ho-so-nang-luc`.
3. **Tự soi**: `/chan-doan` cho kết quả ngay, không bắt để lại số.
4. **Liên hệ**: `/lien-he` (khách) hoặc `/hop-tac#gui-de-nghi` (đối tác). Trên điện thoại luôn có thanh Gọi - Zalo - Tư vấn.
5. **LATIO nhận**: `/api/contact` gửi email và/hoặc webhook, kèm nguồn khách.
6. **Dự phòng**: nếu gửi tự động lỗi, form hiện nút sao chép và mở Zalo. Không khách nào gặp ngõ cụt.

## 3. Sửa nội dung ở đâu

| Muốn đổi | File |
|---|---|
| Địa chỉ, email, hotline, giờ làm, mạng xã hội, số liệu công ty | `src/data/corporate.ts` (`COMPANY_INFO`, `COMPANY_FACTS`) |
| Dự án, tin tức, cột mốc, tuyển dụng | `src/data/corporate.ts` |
| Sáu mảng dịch vụ | `src/data/ecosystem.ts` |
| Hợp tác, quy trình, câu hỏi thường gặp, câu hỏi chẩn đoán | `src/data/operating.ts` |
| Bài blog | `content/blog/*.md`, luật viết ở `content/blog/_guide.md` |

Sửa một chỗ, mọi trang, dữ liệu cho Google, `llms.txt` và hồ sơ PDF tự đổi theo.

## 4. Ba quy tắc không phá

1. **Không có nguồn thì không ghi số.** Số liệu dự án phải có `resultPeriod` và `resultSource`. Số liệu công ty phải khớp latio.vn.
2. **Không đưa thông tin nội bộ của khách** (giá hợp đồng, ngân sách, dữ liệu cá nhân) vào repo. Repo này công khai.
3. **Dùng "-", không dùng "—".** Xưng "LATIO" hoặc "chúng tôi", gọi người đọc là "bạn".

## 5. Cấu hình trên Vercel

Vercel > latio-com-vn > Settings > Environment Variables. Thêm xong phải Redeploy.

| Biến | Bắt buộc | Dùng để |
|---|---|---|
| `SMTP_PASS` | Có (hoặc `RESEND_API_KEY`) | Mật khẩu ứng dụng Gmail 16 ký tự, để form gửi được email |
| `SMTP_USER` | Nên có | Gmail dùng để gửi, mặc định là email công ty |
| `CONTACT_TO_EMAIL` | Không | Email nhận lead nếu khác email công ty |
| `LEAD_WEBHOOK_URL` | Không | Đẩy lead vào Make, n8n, Lark hoặc Google Apps Script |
| `NEXT_PUBLIC_GTM_ID` | Không | Mã Google Tag Manager riêng của latio.com.vn |

Sự kiện đo sẵn: `lead_submit`, `lead_fallback`, `call_click`, `zalo_click`, `diagnosis_complete`, `profile_print`.

## 6. Kiểm tra trước và sau khi đăng

```bash
npm run check                               # nội dung, bài blog, số liệu có nguồn
npm run typecheck
npm run build && npm start
npm run check:site http://localhost:3000    # tiêu đề, canonical, liên kết, schema mọi trang
npm run check:site                          # soi bản đang chạy thật
```

## 7. Thêm một dự án mới

1. Thêm một khối vào `CASE_STUDIES`. Dự án mạnh đặt lên đầu: bốn dự án đầu hiện ở trang chủ.
2. Có số liệu thì điền `results`, `resultPeriod`, `resultSource`.
3. Chạy `npm run check`. Trang dự án, hồ sơ năng lực, sitemap và `llms.txt` tự cập nhật.

## 8. Quay lại bản cũ

Vercel > Deployments > chọn bản trước > Promote to Production. Mã nguồn trước đợt nâng cấp 01/01/2027 nằm ở nhánh `ban-truoc-nang-cap-2027`.
