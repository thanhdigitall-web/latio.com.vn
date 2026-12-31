import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Điều khoản sử dụng",
  description:
    "Điều khoản khi sử dụng website latio.com.vn: phạm vi thông tin, quyền sở hữu nội dung, liên kết ngoài và giới hạn trách nhiệm.",
  path: "/dieu-khoan-su-dung",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Điều khoản sử dụng"
      intro="Khi sử dụng latio.com.vn, bạn đồng ý với các điều khoản dưới đây."
      updated="01/01/2027"
      sections={[
        {
          title: "Phạm vi thông tin",
          body: [
            "Website giới thiệu Công ty LATIO, các mảng dịch vụ, dự án và kiến thức nghề. Nội dung trên website không thay cho báo giá hoặc hợp đồng. Phạm vi công việc, chi phí và cam kết cụ thể chỉ có hiệu lực khi ghi trong hợp đồng giữa hai bên.",
          ],
        },
        {
          title: "Số liệu dự án",
          body: [
            "Số liệu dự án ghi kèm giai đoạn và nguồn. Đây là kết quả của từng khách hàng cụ thể, không phải lời hứa về kết quả tương tự cho doanh nghiệp khác.",
          ],
        },
        {
          title: "Quyền sở hữu nội dung",
          body: [
            "Bài viết, hình ảnh, thiết kế trên website thuộc LATIO hoặc bên cấp quyền cho LATIO. Bạn được trích dẫn kèm liên kết nguồn. Logo và tên khách hàng thuộc về chủ sở hữu của họ. Tư liệu ở trang Báo chí được dùng theo hướng dẫn ghi tại trang đó.",
          ],
        },
        {
          title: "Liên kết ngoài",
          body: [
            "Website có liên kết đến trang của bên khác. LATIO không kiểm soát nội dung các trang đó.",
          ],
        },
        {
          title: "Sử dụng đúng mục đích",
          body: [
            "Vui lòng không gửi thông tin giả mạo, nội dung quảng cáo hàng loạt qua form hoặc can thiệp làm gián đoạn hoạt động của website.",
          ],
        },
        {
          title: "Thay đổi điều khoản",
          body: [
            "LATIO có thể cập nhật điều khoản. Ngày cập nhật được ghi ở cuối trang. Điều khoản được áp dụng theo pháp luật Việt Nam.",
          ],
        },
      ]}
    />
  );
}
