# Quy chuẩn viết bài Blog LATIO (latio.com.vn/blog)

Tài liệu này là "luật" cho mọi bài blog, dù do người hay AI viết. Lịch đăng tự động đọc file này trước mỗi bài.

## 1. Lịch xoay vòng chuyên mục (theo giờ Việt Nam)

| Thứ | Chuyên mục (slug) | Đơn vị liên kết |
|---|---|---|
| Thứ 2 | marketing-thuc-chien | LATIO Agency |
| Thứ 3 | ai-tu-dong-hoa | LATIO Tech & AI |
| Thứ 4 | thuong-hieu-thiet-ke | LATIO Branding & Design |
| Thứ 5 | video-media | LATIO Media & Studio |
| Thứ 6 | su-kien-trai-nghiem | LATIO Event |
| Thứ 7 | kinh-doanh-mien-trung | LATIO Agency |
| Chủ nhật | dao-tao-nghe-nghiep | LATIO Academy |

Chủ đề lấy từ `content/blog/_topics.json`: chọn chủ đề đầu tiên có `"status": "todo"` thuộc chuyên mục của ngày. Viết xong đổi thành `"done"` và ghi `"slug"`, `"date"`. Khi chuyên mục còn dưới 3 chủ đề `todo`, bổ sung thêm 5 chủ đề mới (không trùng ý với các bài đã có).

## 2. File bài viết

- Đường dẫn: `content/blog/<slug>.md`. Slug tiếng Việt không dấu, 3-7 từ, chứa từ khóa chính, ví dụ `phong-marketing-thue-ngoai-da-nang`.
- Frontmatter bắt buộc:

```yaml
---
title: "Tiêu đề 50-65 ký tự, chứa từ khóa chính ở nửa đầu"
description: "Meta description 140-160 ký tự, nói rõ lợi ích người đọc nhận được."
date: 2026-12-14        # ngày đăng, giờ Việt Nam
category: marketing-thuc-chien
keyword: "từ khóa chính"
tags: ["3-6 thẻ ngắn"]
author: "Lê Văn Thạnh"
tldr:                    # 3-5 câu, mỗi câu tự đứng được, có số liệu/kết luận cụ thể
  - "..."
faq:                     # 4-6 câu hỏi người dùng thật sự gõ lên Google/ChatGPT
  - q: "..."
    a: "Trả lời trực tiếp ngay câu đầu, 40-80 từ."
sources:                 # bắt buộc khi bài có số liệu bên ngoài
  - title: "Tên nguồn - đơn vị phát hành, năm"
    url: "https://..."
---
```

- Không cần ảnh bìa: hệ thống tự sinh ảnh bìa thương hiệu theo tiêu đề và màu chuyên mục. Chỉ thêm `cover: "/images/blog/<file>"` khi có ảnh thật của dự án.

## 3. Cấu trúc thân bài (1.200-1.800 từ)

1. **Đoạn mở 2-3 câu**: trả lời thẳng câu hỏi chính của bài ngay lập tức (đây là đoạn AI hay trích dẫn nhất). Không mở bằng "Trong thời đại..." hay "Ngày nay...".
2. **5-8 mục H2**, mỗi H2 là một câu hỏi hoặc một ý rõ ràng chứa biến thể từ khóa. Câu đầu tiên dưới mỗi H2 trả lời trực tiếp, sau đó mới giải thích.
3. Ít nhất **1 bảng so sánh** hoặc **1 danh sách bước có đánh số**.
4. Ít nhất **1 ví dụ thực tế** gắn với doanh nghiệp/ngành ở Đà Nẵng - Huế - Hội An (có thể ẩn tên khách hàng). Không bịa tên khách hàng, không bịa kết quả.
5. **Mục "Checklist áp dụng ngay"** hoặc "Bắt đầu từ đâu" trước phần kết.
6. **2-4 liên kết nội bộ**: tới trang đơn vị liên quan (`/he-sinh-thai/...`), `/du-an`, `/lien-he` hoặc bài blog cũ cùng chủ đề (`/blog/<slug>`). Bài về vấn đề marketing của chủ doanh nghiệp nên dẫn tới `/chan-doan` (bài tự chẩn đoán 8 câu). Có thể dẫn sang https://latio.vn khi nói về dịch vụ marketing.
7. Không viết H1 trong thân bài (tiêu đề đã là H1). Không lặp lại khối FAQ trong thân bài - FAQ nằm ở frontmatter.

## 4. Chuẩn SEO

- Từ khóa chính xuất hiện ở: tiêu đề, slug, description, đoạn mở đầu, ít nhất 1 H2, đoạn kết. Mật độ tự nhiên, không nhồi.
- Dùng 3-5 từ khóa phụ/biến thể dài (long-tail) ở các H2, H3.
- Đoạn văn tối đa 4 câu. Câu ngắn, dễ quét.
- Không trùng ý với bài đã đăng: kiểm tra `content/blog/*.md` trước khi viết.

## 5. Chuẩn GEO (để ChatGPT, Gemini, Perplexity, Google AI Overviews trích dẫn)

- Mỗi khẳng định quan trọng nên có **con số, khung thời gian hoặc điều kiện cụ thể** ("trong 30 ngày đầu", "ngân sách dưới 10 triệu/tháng").
- Số liệu bên ngoài phải lấy từ nguồn tra cứu được (báo cáo, trang chính thức), ghi năm, và đưa vào `sources`. Không có nguồn thì không dùng số.
- Định nghĩa thuật ngữ ngay lần đầu xuất hiện bằng một câu "X là...".
- Nêu rõ thực thể: "Công ty LATIO", "LATIO Agency", "Đà Nẵng" - giúp AI gắn kiến thức với thương hiệu.
- Kinh nghiệm thật của LATIO được dùng: hoạt động từ 2020, hơn 100 doanh nghiệp thuộc hơn 20 ngành nghề, hơn 300 fanpage đã triển khai, năng lực khoảng 300 video/tháng, quản lý ngân sách quảng cáo đến 35 tỷ/tháng, khách hàng tại Đà Nẵng - Huế - Hội An. Kết quả dự án BOSS Đà Nẵng, PK Door, MADE & Meihui, Ghế Cộng được dùng đúng con số trong `src/data/corporate.ts`, kèm giai đoạn và liên kết `/du-an/<slug>`.

## 6. Giọng văn

- Tiếng Việt chuẩn, có dấu, đúng chính tả.
- Giọng CEO: thẳng, rõ, có chính kiến, khích lệ; truyền thống trong giá trị, hiện đại trong công cụ. Không dùng ngôn ngữ Gen Z, không sáo rỗng.
- Dùng dấu gạch ngang ngắn "-", không dùng "—".
- Ngôi viết: "chúng tôi" (LATIO) và "bạn" (người đọc).

## 7. Kiểm tra trước khi đăng

- [ ] Frontmatter đủ trường, `date` là hôm nay (giờ Việt Nam), `category` đúng slug.
- [ ] Tiêu đề 50-65 ký tự, description 140-160 ký tự.
- [ ] 1.200-1.800 từ, 5-8 H2, có bảng hoặc danh sách bước, có checklist.
- [ ] 2-4 liên kết nội bộ hoạt động.
- [ ] Mọi số liệu ngoài có nguồn trong `sources`.
- [ ] Không có ký tự "—".
- [ ] `npm run check` không có lỗi ✗.
- [ ] `npm run build` chạy thành công.
