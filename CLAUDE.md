# latio.com.vn

Đọc `docs/HE-THONG.md` trước khi sửa. Viết blog thì đọc thêm `content/blog/_guide.md`.

- Thông tin công ty chỉ lấy từ `COMPANY_INFO`, `COMPANY_FACTS` trong `src/data/corporate.ts`. Không gõ tay email, số điện thoại, số liệu.
- Không tự thêm con số chưa có nguồn. Repo công khai: không ghi giá hợp đồng, ngân sách hay dữ liệu cá nhân.
- Không tạo trang trùng từ khóa với latio.vn (bảng giá, dịch vụ marketing, giải pháp theo ngành).
- Dùng "-", không dùng "—".
- Trước khi đẩy lên `main`: `npm run check`, `npm run typecheck`, `npm run build`. Đẩy `main` là lên bản thật.
- Build lỗi vì không tải được Google Fonts: tạm thay font trong `src/app/layout.tsx` để build thử, không commit thay đổi đó.
