/** Nội dung vận hành: hợp tác, quy trình, câu hỏi thường gặp, chẩn đoán. */

export interface PartnerModel {
  id: string;
  name: string;
  who: string;
  youBring: string;
  latioBrings: string;
  start: string;
}

export const PARTNER_MODELS: PartnerModel[] = [
  {
    id: "san-xuat",
    name: "Đối tác sản xuất cho agency",
    who: "Agency, studio, freelancer đang nhiều việc hơn số người.",
    youBring: "Khách hàng, định hướng sáng tạo và brief rõ ràng.",
    latioBrings: "Đội content, thiết kế, quay dựng và quảng cáo làm phía sau, theo quy chuẩn hình ảnh của bạn.",
    start: "Bắt đầu bằng một dự án nhỏ để hai bên khớp cách làm việc.",
  },
  {
    id: "gioi-thieu",
    name: "Đối tác giới thiệu khách hàng",
    who: "Người có mạng lưới chủ doanh nghiệp: tư vấn, kế toán, in ấn, nội thất, bất động sản.",
    youBring: "Lời giới thiệu đúng người, đúng lúc họ cần.",
    latioBrings: "Tư vấn, triển khai, báo cáo cho khách và cơ chế ghi nhận thống nhất bằng văn bản với bạn.",
    start: "Gửi thông tin, LATIO trao đổi cơ chế trước khi nhận khách đầu tiên.",
  },
  {
    id: "dao-tao",
    name: "Giảng viên và đơn vị đào tạo",
    who: "Người đang làm nghề giỏi, trung tâm, hiệp hội, câu lạc bộ doanh nghiệp.",
    youBring: "Chuyên môn thực chiến hoặc cộng đồng học viên.",
    latioBrings: "LATIO Academy lo chương trình, truyền thông tuyển sinh và vận hành lớp.",
    start: "Thử một buổi workshop hoặc một lớp ngắn cùng nhau.",
  },
  {
    id: "nha-truong",
    name: "Nhà trường và thực tập sinh",
    who: "Khoa, trường có sinh viên marketing, thiết kế, truyền thông, công nghệ.",
    youBring: "Sinh viên năm cuối và mục tiêu đầu ra của chương trình.",
    latioBrings: "Vị trí thực tập có người hướng dẫn, dự án thật và buổi chia sẻ nghề tại trường.",
    start: "Thống nhất kỳ thực tập gần nhất và số lượng phù hợp.",
  },
  {
    id: "dau-tu",
    name: "Nhà đầu tư và đồng phát triển",
    who: "Cá nhân, doanh nghiệp muốn cùng xây một mảng dịch vụ hoặc thương hiệu mới.",
    youBring: "Vốn, sản phẩm, kênh phân phối hoặc kinh nghiệm ngành.",
    latioBrings: "Năng lực marketing, thương hiệu, công nghệ và đội vận hành để đưa ý tưởng ra thị trường.",
    start: "Một buổi làm việc trực tiếp với CEO. Thông tin tài chính trao đổi riêng, có cam kết bảo mật.",
  },
];

export interface ProcessStep {
  name: string;
  doing: string;
  youGet: string;
  weNeed: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    name: "Tiếp nhận",
    doing: "LATIO liên hệ lại trong 24 giờ làm việc, hỏi rõ mục tiêu, sản phẩm và điều đang vướng.",
    youGet: "Biết ngay LATIO có phù hợp hay không. Nếu không, chúng tôi nói thẳng.",
    weNeed: "Tên doanh nghiệp, sản phẩm chính, điều bạn muốn thay đổi.",
  },
  {
    name: "Khảo sát",
    doing: "Xem các kênh hiện có, quảng cáo đã chạy, cách tiếp nhận khách và đối thủ trong khu vực.",
    youGet: "Danh sách điểm nghẽn, xếp theo mức ảnh hưởng đến doanh thu.",
    weNeed: "Quyền xem số liệu fanpage, quảng cáo, website và phản hồi thật từ khách.",
  },
  {
    name: "Đề xuất",
    doing: "Chọn kênh chính, ghép các mảng dịch vụ vừa đủ, tách riêng phí dịch vụ và ngân sách quảng cáo.",
    youGet: "Kế hoạch, hạng mục bàn giao, thời gian và chi phí ghi rõ trong hợp đồng.",
    weNeed: "Ngân sách dự kiến và người có quyền quyết định.",
  },
  {
    name: "Triển khai",
    doing: "Một Account làm đầu mối. Content, Design, Media, Ads và Web cùng làm trên một kế hoạch.",
    youGet: "Nội dung gửi duyệt trước khi đăng, lịch rõ ràng, một người để hỏi mọi việc.",
    weNeed: "Duyệt đúng hẹn, cung cấp hình ảnh, thông tin sản phẩm và lịch quay.",
  },
  {
    name: "Đo và điều chỉnh",
    doing: "Đọc số liệu, giữ phần hiệu quả, dừng phần không ra khách, đề xuất việc cho kỳ tiếp theo.",
    youGet: "Báo cáo định kỳ: chi phí, số khách liên hệ, kết quả và việc cần làm tiếp.",
    weNeed: "Số đơn hàng, lịch hẹn thực tế để đối chiếu với số liệu quảng cáo.",
  },
];

export interface FaqGroup {
  name: string;
  items: { q: string; a: string }[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    name: "Về Công ty LATIO",
    items: [
      {
        q: "LATIO là công ty gì?",
        a: "LATIO là tên thương hiệu của Công ty TNHH Truyền thông và Công nghệ LATIO, thành lập năm 2020 tại Đà Nẵng. Công ty có sáu mảng: LATIO Agency (marketing), LATIO Academy (đào tạo), LATIO Event (sự kiện), LATIO Tech & AI (website, tự động hóa), LATIO Media & Studio (hình ảnh, video) và LATIO Branding & Design (thương hiệu).",
      },
      {
        q: "latio.com.vn khác latio.vn và latioacademy.com ở điểm nào?",
        a: "latio.com.vn là website của công ty: giới thiệu hệ sinh thái, dự án, hợp tác, đầu tư và tuyển dụng. latio.vn là website dịch vụ marketing, có bảng giá từng gói. latioacademy.com là website đào tạo, có thông tin khóa học.",
      },
      {
        q: "LATIO ở đâu và làm việc giờ nào?",
        a: "Văn phòng LATIO tại 86 Đoàn Văn Cừ, Phường Hòa Khánh, Thành phố Đà Nẵng. Giờ làm việc từ Thứ 2 đến Thứ 7, 8h30 - 12h00 và 14h00 - 18h00. Hotline và Zalo: 0868 651 224.",
      },
      {
        q: "LATIO có nhận khách ngoài Đà Nẵng không?",
        a: "Có. LATIO phục vụ thường xuyên tại Đà Nẵng, Huế, Hội An và nhận dự án trên toàn quốc. Những hạng mục cần có mặt tại chỗ như quay chụp hay sự kiện sẽ được trao đổi chi phí di chuyển ngay trong báo giá.",
      },
    ],
  },
  {
    name: "Dịch vụ và chi phí",
    items: [
      {
        q: "Nên bắt đầu từ mảng dịch vụ nào?",
        a: "Bắt đầu từ chỗ đang làm bạn mất khách nhiều nhất. Nếu khách chưa nhớ thương hiệu, làm Branding trước. Nếu có thương hiệu nhưng ít người biết, làm Agency và Media. Nếu khách hỏi nhiều mà chốt ít, xem lại khâu tiếp nhận với Tech & AI. Bài chẩn đoán trên website giúp bạn xác định trong khoảng 2 phút.",
      },
      {
        q: "Có thể thuê riêng một mảng thay vì trọn gói không?",
        a: "Có. Mỗi mảng nhận việc độc lập. Khi cần kết hợp nhiều mảng, bạn vẫn chỉ làm việc với một đầu mối và một kế hoạch chung.",
      },
      {
        q: "Chi phí dịch vụ của LATIO là bao nhiêu?",
        a: "Dịch vụ marketing có bảng giá công khai tại latio.vn, khóa học có học phí tại latioacademy.com. Sự kiện, video, thương hiệu và phần mềm phụ thuộc quy mô nên LATIO báo giá theo yêu cầu cụ thể.",
      },
      {
        q: "Ngân sách quảng cáo có nằm trong phí dịch vụ không?",
        a: "Không nên gộp. Tiền trả cho Facebook, Google, TikTok và phí dịch vụ của LATIO được tách thành hai khoản để bạn biết chính xác tiền đi đâu.",
      },
      {
        q: "LATIO có cam kết doanh số không?",
        a: "LATIO cam kết phạm vi công việc, tiến độ và báo cáo minh bạch ghi trong hợp đồng. Doanh số còn phụ thuộc sản phẩm, giá bán và khâu chốt đơn của doanh nghiệp, nên chúng tôi không hứa một con số khi chưa khảo sát.",
      },
    ],
  },
  {
    name: "Làm việc cùng nhau",
    items: [
      {
        q: "Sau khi gửi yêu cầu thì chuyện gì xảy ra?",
        a: "LATIO liên hệ lại trong 24 giờ làm việc qua số điện thoại hoặc Zalo bạn để lại, trao đổi mục tiêu, sau đó khảo sát và gửi đề xuất. Bạn không mất phí cho bước trao đổi ban đầu.",
      },
      {
        q: "Nội dung có được duyệt trước khi đăng không?",
        a: "Có. Nội dung được gửi để bạn duyệt trước khi đăng. Account của LATIO tổng hợp góp ý và chuyển cho đội sản xuất.",
      },
      {
        q: "Ai giữ tài khoản fanpage, quảng cáo và website?",
        a: "Tài sản số thuộc về doanh nghiệp của bạn. LATIO chỉ nhận quyền cần thiết để làm việc, và gỡ hoặc bàn giao lại quyền truy cập khi kết thúc hợp đồng.",
      },
      {
        q: "Muốn hợp tác với LATIO thì liên hệ thế nào?",
        a: "Vào trang Hợp tác & Đầu tư, chọn hình thức phù hợp và gửi đề nghị. LATIO đang mở năm hình thức: sản xuất cho agency, giới thiệu khách hàng, đào tạo, nhà trường và đồng đầu tư.",
      },
      {
        q: "Ứng tuyển vào LATIO bằng cách nào?",
        a: "Gửi CV và portfolio về tuyendung.latio@gmail.com, tiêu đề ghi rõ vị trí. Các vị trí đang mở có trên trang Tuyển dụng.",
      },
    ],
  },
];

/* ---------- Chẩn đoán ---------- */

export type Pillar = "nhan-dien" | "noi-dung" | "keo-khach" | "chot-giu";

export interface PillarInfo {
  id: Pillar;
  name: string;
  weak: string;
  actions: string[];
  divisions: string[];
}

export const PILLARS: PillarInfo[] = [
  {
    id: "nhan-dien",
    name: "Nhận diện",
    weak: "Khách gặp bạn nhưng chưa nhớ được bạn khác người bên cạnh ở điểm nào.",
    actions: [
      "Viết một câu nói rõ: bạn bán cho ai, giải quyết việc gì, khác ở đâu.",
      "Thống nhất logo, hai màu chính và một kiểu chữ trên mọi kênh.",
      "Thay ảnh bìa, ảnh đại diện và mô tả ngắn giống nhau ở fanpage, Zalo, Google Maps.",
    ],
    divisions: ["latio-branding"],
  },
  {
    id: "noi-dung",
    name: "Nội dung",
    weak: "Kênh chưa đủ đều và chưa đủ thật để khách tin trước khi nhắn tin.",
    actions: [
      "Ghi lại 10 câu khách hay hỏi nhất, mỗi câu làm một bài hoặc một video ngắn.",
      "Quay sản phẩm, xưởng, công trình hoặc quán thật thay cho ảnh minh họa.",
      "Chốt một lịch đăng cố định mỗi tuần, ít nhưng đều.",
    ],
    divisions: ["latio-media", "latio-agency"],
  },
  {
    id: "keo-khach",
    name: "Kéo khách",
    weak: "Khách mới đến theo may rủi, chưa có nguồn nào bạn chủ động tăng giảm được.",
    actions: [
      "Chọn một kênh chính theo cách khách tìm mua, không theo kênh đang thịnh hành.",
      "Cập nhật Google Maps: ảnh thật, giờ mở cửa, trả lời đánh giá.",
      "Ghi chi phí cho mỗi khách nhắn tin mỗi tuần, dừng mẫu quảng cáo đắt nhất.",
    ],
    divisions: ["latio-agency"],
  },
  {
    id: "chot-giu",
    name: "Chốt và giữ khách",
    weak: "Khách đã hỏi nhưng rơi mất giữa đường, hoặc mua một lần rồi thôi.",
    actions: [
      "Đặt mốc trả lời tin nhắn trong 5 phút ở giờ mở cửa và phân người trực.",
      "Lưu mọi khách đã hỏi vào một bảng: tên, số, nhu cầu, ngày gọi lại.",
      "Nhắn lại khách cũ theo mốc 30 ngày với lý do cụ thể.",
    ],
    divisions: ["latio-tech-ai", "latio-academy"],
  },
];

export interface DiagnosisQuestion {
  pillar: Pillar;
  q: string;
  options: [string, string, string];
}

/** Đáp án xếp từ yếu đến mạnh: 0, 1, 2 điểm. */
export const DIAGNOSIS: DiagnosisQuestion[] = [
  { pillar: "nhan-dien", q: "Khách có nói được bạn khác đối thủ ở điểm nào không?", options: ["Không, họ chủ yếu hỏi giá", "Một số khách quen nói được", "Có, đó là lý do họ chọn"] },
  { pillar: "nhan-dien", q: "Logo, màu và hình ảnh trên các kênh đang thế nào?", options: ["Mỗi nơi một kiểu", "Có logo nhưng dùng chưa đều", "Đồng bộ, có quy chuẩn"] },
  { pillar: "noi-dung", q: "Tháng vừa rồi bạn đăng bài, video đều không?", options: ["Gần như không đăng", "Có đăng nhưng thất thường", "Đều theo lịch mỗi tuần"] },
  { pillar: "noi-dung", q: "Hình ảnh, video bạn dùng lấy từ đâu?", options: ["Chủ yếu lấy trên mạng", "Tự chụp, lúc có lúc không", "Quay chụp thật, có kho lưu"] },
  { pillar: "keo-khach", q: "Khách mới tháng này đến từ đâu?", options: ["Người quen giới thiệu, đi ngang", "Có vài kênh nhưng không rõ kênh nào", "Biết rõ kênh và số khách mỗi kênh"] },
  { pillar: "keo-khach", q: "Bạn có biết tốn bao nhiêu tiền để có một khách nhắn tin?", options: ["Chưa từng tính", "Áng chừng", "Theo dõi mỗi tuần"] },
  { pillar: "chot-giu", q: "Khách nhắn tin thì bao lâu có người trả lời?", options: ["Có khi qua ngày", "Trong khoảng một giờ", "Trong vài phút"] },
  { pillar: "chot-giu", q: "Thông tin khách đã hỏi, đã mua được lưu ở đâu?", options: ["Trong tin nhắn, không lưu riêng", "Có sổ hoặc bảng, cập nhật thất thường", "Có danh sách và lịch chăm lại"] },
];
