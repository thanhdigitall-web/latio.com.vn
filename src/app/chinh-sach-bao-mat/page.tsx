import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Chính sách bảo mật",
  description:
    "LATIO thu thập thông tin gì trên latio.com.vn, dùng vào việc gì, lưu bao lâu, ai được tiếp cận và cách bạn yêu cầu xem, sửa hoặc xóa.",
  path: "/chinh-sach-bao-mat",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Chính sách bảo mật"
      intro="Áp dụng cho website latio.com.vn, thống nhất với chính sách tại latio.vn."
      updated="01/01/2027"
      sections={[
        {
          title: "Thông tin LATIO thu thập",
          body: [
            [
              "Thông tin bạn tự nhập vào form: họ tên, số điện thoại, email, tên doanh nghiệp, nhu cầu và ngân sách dự kiến.",
              "Hồ sơ ứng tuyển bạn chủ động gửi qua email.",
              "Nguồn truy cập đi kèm form khi bạn bấm gửi: trang bạn vào đầu tiên, website giới thiệu và mã chiến dịch quảng cáo nếu có.",
            ],
            "Câu trả lời của bài chẩn đoán chỉ nằm trên trình duyệt của bạn. LATIO chỉ nhận được khi bạn chọn gửi kết quả.",
          ],
        },
        {
          title: "Mục đích sử dụng",
          body: [
            "LATIO dùng thông tin để liên hệ lại, tư vấn, báo giá, thực hiện hợp đồng, trao đổi hợp tác hoặc xét tuyển, đúng với yêu cầu bạn đã gửi.",
          ],
        },
        {
          title: "Thời gian lưu trữ",
          body: [
            "Yêu cầu tư vấn không dẫn đến hợp đồng được lưu tối đa 24 tháng. Thông tin hợp đồng và chứng từ được lưu theo quy định về kế toán. Bạn có thể yêu cầu xóa sớm hơn, trừ phần pháp luật bắt buộc phải giữ.",
          ],
        },
        {
          title: "Ai được tiếp cận",
          body: [
            [
              "Nhân sự LATIO trực tiếp xử lý yêu cầu của bạn.",
              "Nhà cung cấp hạ tầng website, email và công cụ quản lý yêu cầu, trong phạm vi cần để hệ thống hoạt động. Máy chủ của các nhà cung cấp này có thể đặt ngoài Việt Nam.",
              "Cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định pháp luật.",
            ],
            "LATIO không bán và không trao đổi thông tin của bạn cho bên thứ ba vì mục đích thương mại.",
          ],
        },
        {
          title: "Lưu trữ trên trình duyệt và đo lường",
          body: [
            "Website dùng bộ nhớ phiên của trình duyệt để nhớ nguồn truy cập và kết quả chẩn đoán. Dữ liệu này tự mất khi bạn đóng tab. Khi LATIO bật thêm công cụ đo lường, công cụ đó có thể dùng cookie; bạn có thể chặn cookie trong cài đặt trình duyệt.",
          ],
        },
        {
          title: "Quyền của bạn",
          body: [
            "Bạn có quyền yêu cầu xem, chỉnh sửa, xóa hoặc ngừng xử lý thông tin cá nhân. Gửi email hoặc gọi hotline bên dưới, LATIO xử lý trong 07 ngày làm việc.",
          ],
        },
        {
          title: "An toàn dữ liệu",
          body: [
            "Website dùng kết nối mã hóa HTTPS và giới hạn người được xem yêu cầu. Nếu xảy ra sự cố lộ thông tin, LATIO thông báo cho người bị ảnh hưởng và cơ quan chức năng theo quy định về bảo vệ dữ liệu cá nhân.",
          ],
        },
      ]}
    />
  );
}
