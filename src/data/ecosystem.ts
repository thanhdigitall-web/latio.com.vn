export interface DivisionMetric {
  value: string;
  label: string;
}

export interface DivisionService {
  title: string;
  description: string;
  deliverables: string[];
}

export interface Division {
  id: string;
  code: string;
  slug: string;
  name: string;
  shortName: string;
  domainLabel: string;
  externalUrl?: string;
  category: string;
  tagline: string;
  summary: string;
  heroDescription: string;
  image: string;
  accentFrom: string;
  accentTo: string;
  badgeColor: string;
  featured: boolean;
  metrics: DivisionMetric[];
  highlights: string[];
  services: DivisionService[];
  idealFor: string[];
  synergyNote: string;
}

export const DIVISIONS: Division[] = [
  {
    id: "agency",
    code: "01",
    slug: "latio-agency",
    name: "LATIO Agency",
    shortName: "Agency",
    domainLabel: "latio.vn",
    externalUrl: "https://latio.vn",
    category: "Digital Marketing & AI Growth",
    tagline: "Phòng Marketing Thuê Ngoài & Tăng trưởng Số Ứng dụng AI",
    summary:
      "Đơn vị nòng cốt (latio.vn) chuyên cung cấp giải pháp Digital Marketing toàn diện, phòng marketing thuê ngoài, quảng cáo chuyển đổi đa kênh và tối ưu SEO/GEO/AEO theo mô hình AI-Native.",
    heroDescription:
      "LATIO Agency (latio.vn) đóng vai trò mũi nhọn tăng trưởng trong hệ sinh thái Công ty LATIO. Chúng tôi kết hợp tư duy chiến lược sắc bén cùng sức mạnh công nghệ AI để biến ngân sách marketing thành doanh thu đo lường được cho doanh nghiệp.",
    image: "/images/unit-agency.jpg",
    accentFrom: "#2563EB",
    accentTo: "#4F46E5",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    featured: true,
    metrics: [
      { value: "300+", label: "Doanh nghiệp đồng hành" },
      { value: "3.8x", label: "ROAS trung bình chiến dịch" },
      { value: "45%", label: "Tối ưu chi phí vận hành nhờ AI" },
    ],
    highlights: [
      "Phòng Marketing Thuê Ngoài trọn gói",
      "Performance Ads (Facebook, TikTok, Google)",
      "SEO, GEO & AEO chuẩn tìm kiếm AI",
      "Quản trị đa kênh & AI Content System",
    ],
    services: [
      {
        title: "Phòng Marketing Thuê Ngoài (Outsource Marketing)",
        description:
          "Vận hành như bộ phận marketing nội bộ chuyên nghiệp từ chiến lược, kế hoạch nội dung, thiết kế đến báo cáo KPI minh bạch theo tuần/tháng.",
        deliverables: [
          "Chiến lược tăng trưởng tổng thể theo quý",
          "Đội ngũ chuyên trách: Strategy, Content, Design, Ads",
          "Dashboard báo cáo hiệu quả thời gian thực",
        ],
      },
      {
        title: "Quảng cáo Đa kênh Chuyển đổi (Performance Ads)",
        description:
          "Hoạch định ngân sách và tối ưu chiến dịch quảng cáo trên Meta, TikTok, Google Ads dựa trên dữ liệu hành vi khách hàng và phân tích AI.",
        deliverables: [
          "Thiết lập hệ thống Tracking & Conversion API",
          "A/B Testing sáng tạo & tối ưu CPA/ROAS liên tục",
          "Xây dựng phễu Retargeting đa điểm chạm",
        ],
      },
      {
        title: "SEO, GEO & AEO Chuẩn Thời đại AI",
        description:
          "Tối ưu hóa hiển thị bền vững không chỉ trên Google Search mà còn trên các công cụ trả lời AI (ChatGPT, Gemini, Perplexity).",
        deliverables: [
          "Audit kỹ thuật SEO & cấu trúc thực thể (Entity)",
          "Chiến lược nội dung chuyên sâu chuẩn E-E-A-T",
          "Tối ưu dữ liệu có cấu trúc cho AI Overview",
        ],
      },
      {
        title: "Quản trị & Phát triển Hệ sinh thái Kênh Social",
        description:
          "Xây dựng cộng đồng thương hiệu gắn kết trên Fanpage, TikTok, LinkedIn, YouTube với quy trình sản xuất nội dung nhất quán.",
        deliverables: [
          "Lịch biên tập nội dung đa định dạng",
          "Seeding cộng đồng & quản trị khủng hoảng nhẹ",
          "Tối ưu tương tác và tỷ lệ inbox chuyển đổi",
        ],
      },
    ],
    idealFor: [
      "Doanh nghiệp SME muốn tăng trưởng doanh số online nhưng chưa có phòng marketing bài bản",
      "Thương hiệu F&B, Du lịch, Giáo dục, Bất động sản, Y tế & Bán lẻ cần mở rộng quy mô",
      "Doanh nghiệp cần chuyển dịch sang quy trình AI Marketing tinh gọn, đo lường chuẩn xác",
    ],
    synergyNote:
      "Kết hợp trực tiếp cùng LATIO Media (sản xuất sáng tạo), LATIO Tech (landing page & automation) và LATIO Branding để khép kín hành trình khách hàng.",
  },
  {
    id: "academy",
    code: "02",
    slug: "latio-academy",
    name: "LATIO Academy",
    shortName: "Academy",
    domainLabel: "latioacademy.com",
    externalUrl: "https://latioacademy.com",
    category: "Giáo dục & Đào tạo Thực chiến",
    tagline: "Học viện Đào tạo Marketing, Thiết kế & Ứng dụng AI Thực chiến",
    summary:
      "Nâng tầm năng lực nhân sự số và đội ngũ doanh nghiệp thông qua các chương trình đào tạo thực chiến về AI Marketing, Performance Ads, Thiết kế sáng tạo và Chuyển đổi số.",
    heroDescription:
      "LATIO Academy (latioacademy.com) chuyển hóa tri thức từ các dự án thực tế của Công ty LATIO thành giáo trình thực chiến, dễ ứng dụng ngay vào công việc cho cá nhân và doanh nghiệp (In-house Training).",
    image: "/images/unit-academy.jpg",
    accentFrom: "#4F46E5",
    accentTo: "#7C3AED",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    featured: true,
    metrics: [
      { value: "5.000+", label: "Học viên & nhân sự đã đào tạo" },
      { value: "40+", label: "Chương trình In-house doanh nghiệp" },
      { value: "96%", label: "Tỷ lệ ứng dụng thực tế sau khóa học" },
    ],
    highlights: [
      "Đào tạo AI ứng dụng cho Doanh nghiệp",
      "Thực chiến Facebook & TikTok Ads",
      "Thiết kế Đồ họa & Dựng Video ngắn",
      "Coaching 1:1 cho Chủ doanh nghiệp",
    ],
    services: [
      {
        title: "Đào tạo In-house AI & Digital cho Doanh nghiệp",
        description:
          "Thiết kế giáo trình may đo riêng theo ngành hàng và quy trình vận hành thực tế của từng công ty, giúp đội ngũ tăng gấp 2-3 lần hiệu suất.",
        deliverables: [
          "Khảo sát năng lực nhân sự & thiết kế khung đào tạo",
          "Workshop thực hành trực tiếp trên case của doanh nghiệp",
          "Bộ Prompt & SOP ứng dụng AI bàn giao nội bộ",
        ],
      },
      {
        title: "Khóa học AI Marketing & Sáng tạo Nội dung",
        description:
          "Làm chủ hệ sinh thái công cụ AI để nghiên cứu thị trường, sản xuất nội dung đa kênh, hình ảnh và video chuyên nghiệp trong thời gian ngắn.",
        deliverables: [
          "Tư duy xây dựng quy trình AI Workflow chuẩn",
          "Thực hành 100% dự án thật có mentor sửa bài",
          "Cập nhật công nghệ & cộng đồng hỗ trợ trọn đời",
        ],
      },
      {
        title: "Thực chiến Performance Ads & Thương mại Điện tử",
        description:
          "Đào tạo bài bản từ tư duy sản phẩm, đọc chỉ số, tối ưu ngân sách đến mở rộng quy mô quảng cáo trên Facebook và TikTok.",
        deliverables: [
          "Kỹ thuật tối ưu tài khoản & cấu trúc chiến dịch",
          "Phân tích dữ liệu & xử lý tình huống thực tế",
          "Tài liệu checklist triển khai chiến dịch",
        ],
      },
      {
        title: "Đào tạo Thiết kế Sáng tạo & Video Production",
        description:
          "Trang bị kỹ năng thiết kế đồ họa (Photoshop, Canva Pro) và quay dựng video ngắn (CapCut, tư duy kịch bản) cho marketer hiện đại.",
        deliverables: [
          "Nền tảng bố cục, màu sắc & nhận diện thị giác",
          "Quy trình dựng video thu hút 3 giây đầu tiên",
          "Portfolio sản phẩm hoàn thiện sau khóa học",
        ],
      },
    ],
    idealFor: [
      "Doanh nghiệp cần chuẩn hóa năng lực marketing & ứng dụng AI cho đội ngũ nội bộ",
      "Chủ doanh nghiệp muốn nắm rõ bản chất digital để quản trị đội ngũ/agency hiệu quả",
      "Nhân sự marketing, designer, sinh viên muốn nâng cấp kỹ năng thực chiến chuẩn agency",
    ],
    synergyNote:
      "Giáo trình được cập nhật trực tiếp từ đội ngũ chuyên gia đang vận hành dự án tại LATIO Agency và LATIO Tech & AI.",
  },
  {
    id: "event",
    code: "03",
    slug: "latio-event",
    name: "LATIO Event",
    shortName: "Event",
    domainLabel: "event.latio.com.vn",
    category: "Sự kiện & Trải nghiệm Thương hiệu",
    tagline: "Tổ chức Sự kiện, Activation & Trải nghiệm Thương hiệu Đẳng cấp",
    summary:
      "Kiến tạo không gian sự kiện sáng tạo, hội nghị doanh nghiệp, lễ ra mắt sản phẩm và chiến dịch activation kết hợp công nghệ trình chiếu hiện đại và truyền thông đa kênh.",
    heroDescription:
      "LATIO Event kiến tạo những điểm chạm thực tế đầy cảm xúc — nơi câu chuyện thương hiệu bước ra khỏi màn hình để kết nối trực tiếp với khách hàng, đối tác và truyền thông với độ chỉn chu tuyệt đối.",
    image: "/images/unit-event.svg",
    accentFrom: "#0284C7",
    accentTo: "#2563EB",
    badgeColor: "bg-sky-50 text-sky-700 border-sky-200",
    featured: true,
    metrics: [
      { value: "120+", label: "Sự kiện & Activation quy mô lớn" },
      { value: "50K+", label: "Khách tham dự trực tiếp" },
      { value: "100%", label: "Chuẩn tiến độ & an toàn vận hành" },
    ],
    highlights: [
      "Hội nghị, Hội thảo & Gala Doanh nghiệp",
      "Lễ Ra mắt Thương hiệu & Sản phẩm",
      "Brand Activation & Roadshow tương tác",
      "Công nghệ sân khấu LED, 3D Mapping & Livestream",
    ],
    services: [
      {
        title: "Hội nghị Khách hàng, Hội thảo & Corporate Gala",
        description:
          "Lên ý tưởng chủ đề, kịch bản tổng đạo diễn, thiết kế không gian 3D và điều phối vận hành trọn gói cho các sự kiện cấp cao của doanh nghiệp.",
        deliverables: [
          "Concept chủ đạo, Key Visual & thiết kế sân khấu 3D",
          "Hệ thống âm thanh, ánh sáng, màn LED chuẩn hội nghị",
          "Kịch bản MC, nghệ sĩ biểu diễn & điều phối hiện trường",
        ],
      },
      {
        title: "Lễ Ra mắt Sản phẩm & Khai trương (Grand Launch)",
        description:
          "Tạo khoảnh khắc bùng nổ truyền thông cho thương hiệu mới hoặc dòng sản phẩm chiến lược với trải nghiệm thị giác ấn tượng.",
        deliverables: [
          "Nghi thức ra mắt sáng tạo tích hợp công nghệ",
          "Khu vực check-in, trưng bày sản phẩm & media wall",
          "Booking KOL/KOC, báo chí & truyền thông sự kiện",
        ],
      },
      {
        title: "Brand Activation & Triển lãm Tương tác",
        description:
          "Thiết kế gian hàng triển lãm, chuỗi booth kích hoạt thương hiệu tại trung tâm thương mại, trường đại học và khu đô thị.",
        deliverables: [
          "Thiết kế & thi công gian hàng, booth tương tác",
          "Minigame số hóa thu thập data khách hàng (QR/O2O)",
          "Đội ngũ PG/PB & quản lý vận hành toàn tuyến",
        ],
      },
      {
        title: "Sự kiện Hybrid & Truyền thông Khuếch đại 360°",
        description:
          "Kết hợp sự kiện offline cùng livestream đa nền tảng và chiến dịch digital trước - trong - sau sự kiện để nhân rộng sức lan tỏa.",
        deliverables: [
          "Hệ thống livestream đa góc máy chuẩn truyền hình",
          "Sản xuất Recap Film nhanh trong 24 giờ",
          "Chiến dịch PR & Social Ads khuếch đại độ phủ",
        ],
      },
    ],
    idealFor: [
      "Tập đoàn, doanh nghiệp tổ chức hội nghị thường niên, tri ân đối tác, kỷ niệm thành lập",
      "Thương hiệu ra mắt sản phẩm mới, khai trương chuỗi chi nhánh, mở bán dự án",
      "Đơn vị cần kết hợp trọn gói Tổ chức Sự kiện + Media quay chụp + Truyền thông Digital",
    ],
    synergyNote:
      "Đồng bộ liền mạch với LATIO Branding (Key Visual), LATIO Media (Recap & Livestream) và LATIO Agency (Phủ sóng truyền thông 360°).",
  },
  {
    id: "tech-ai",
    code: "04",
    slug: "latio-tech-ai",
    name: "LATIO Tech & AI",
    shortName: "Tech & AI",
    domainLabel: "tech.latio.com.vn",
    category: "Công nghệ & AI Automation",
    tagline: "Hạ tầng Công nghệ, AI Automation & Nền tảng Số Doanh nghiệp",
    summary:
      "Thiết kế hệ thống tự động hóa AI, phát triển Website/WebApp hiệu năng cao, trợ lý AI chăm sóc khách hàng và giải pháp dữ liệu CRM giúp doanh nghiệp vận hành tinh gọn.",
    heroDescription:
      "LATIO Tech & AI là động cơ công nghệ đứng sau toàn bộ hệ sinh thái LATIO. Chúng tôi xây dựng những nền tảng số bền vững và hệ thống tự động hóa thông minh giúp doanh nghiệp tiết kiệm hàng nghìn giờ vận hành mỗi năm.",
    image: "/images/unit-tech-ai.svg",
    accentFrom: "#6366F1",
    accentTo: "#9333EA",
    badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
    featured: true,
    metrics: [
      { value: "80+", label: "Hệ thống Web & AI triển khai" },
      { value: "99.9%", label: "Uptime nền tảng doanh nghiệp" },
      { value: "24/7", label: "AI Agent chăm sóc khách hàng" },
    ],
    highlights: [
      "AI Agent & Tự động hóa Quy trình (n8n, Make, API)",
      "Phát triển Website tập đoàn & WebApp cao cấp",
      "Tích hợp CRM, CDP & Hệ thống Dữ liệu",
      "Tư vấn Chuyển đổi số & Hạ tầng Cloud",
    ],
    services: [
      {
        title: "AI Automation & Trợ lý AI Doanh nghiệp (AI Agents)",
        description:
          "Triển khai trợ lý AI tư vấn đa kênh (Website, Zalo OA, Facebook Messenger), tự động phân loại lead và kết nối trực tiếp vào CRM nội bộ.",
        deliverables: [
          "Huấn luyện AI theo kho tri thức độc quyền doanh nghiệp",
          "Luồng tự động hóa đồng bộ lead, báo giá & nhắc lịch",
          "Giảm 60-70% tải công việc lặp lại cho đội CSKH/Sales",
        ],
      },
      {
        title: "Thiết kế & Phát triển Website Tập đoàn / WebApp",
        description:
          "Xây dựng website hiện đại trên nền tảng Next.js/React đạt chuẩn Core Web Vitals, bảo mật cao, tối ưu SEO kỹ thuật và dễ dàng mở rộng.",
        deliverables: [
          "Thiết kế UI/UX độc bản theo nhận diện thương hiệu",
          "Tốc độ tải siêu nhanh, tương thích hoàn hảo mọi thiết bị",
          "Hệ thống quản trị nội dung (CMS) linh hoạt, thân thiện",
        ],
      },
      {
        title: "Tích hợp Hệ thống CRM & Phân tích Dữ liệu (BI)",
        description:
          "Kết nối dữ liệu từ quảng cáo, website, tổng đài và điểm bán về một trung tâm duy nhất giúp ban lãnh đạo ra quyết định chuẩn xác.",
        deliverables: [
          "Thiết lập luồng đồng bộ dữ liệu đa nền tảng",
          "Báo cáo quản trị thông minh theo thời gian thực",
          "Chuẩn hóa phễu chăm sóc khách hàng tự động",
        ],
      },
    ],
    idealFor: [
      "Doanh nghiệp muốn ứng dụng AI vào thực tế vận hành thay vì chỉ dừng ở mức thử nghiệm",
      "Tập đoàn, công ty đa chi nhánh cần nâng cấp website chuẩn quốc tế & chuẩn SEO",
      "Đơn vị kinh doanh cần tự động hóa quy trình thu thập, phân loại và chăm sóc khách hàng",
    ],
    synergyNote:
      "Cung cấp lõi công nghệ, hạ tầng dữ liệu và công cụ AI cho toàn bộ các mảng dịch vụ còn lại trong hệ sinh thái Công ty LATIO.",
  },
  {
    id: "media",
    code: "05",
    slug: "latio-media",
    name: "LATIO Media & Studio",
    shortName: "Media",
    domainLabel: "media.latio.com.vn",
    category: "Sản xuất Hình ảnh & Phim Ảnh",
    tagline: "Sản xuất TVC, Phim Doanh nghiệp & Hệ thống Video Đa nền tảng",
    summary:
      "Xưởng sáng tạo nội dung hình ảnh chất lượng điện ảnh: từ phim doanh nghiệp, TVC thương mại, nhiếp ảnh cao cấp đến dây chuyền sản xuất short-form video viral.",
    heroDescription:
      "LATIO Media & Studio biến thông điệp phức tạp của thương hiệu thành những thước phim giàu cảm xúc và hình ảnh sắc nét, chinh phục thị giác khán giả ngay từ những khung hình đầu tiên.",
    image: "/images/unit-media.svg",
    accentFrom: "#0EA5E9",
    accentTo: "#6366F1",
    badgeColor: "bg-cyan-50 text-cyan-700 border-cyan-200",
    featured: false,
    metrics: [
      { value: "1.200+", label: "Video thương mại & TVC đã xuất xưởng" },
      { value: "85M+", label: "Lượt xem tự nhiên trên nền tảng số" },
      { value: "4K/6K", label: "Chuẩn sản xuất thiết bị điện ảnh" },
    ],
    highlights: [
      "TVC Quảng cáo & Viral Campaign Film",
      "Phim Doanh nghiệp (Corporate Profile Film)",
      "Dây chuyền Video ngắn TikTok / Reels / Shorts",
      "Nhiếp ảnh Thương mại & Studio Livestream",
    ],
    services: [
      {
        title: "Sản xuất TVC & Phim Giới thiệu Doanh nghiệp",
        description:
          "Xây dựng kịch bản sáng tạo, tiền kỳ, bấm máy với thiết bị chuẩn điện ảnh và hậu kỳ màu sắc/âm thanh sắc sảo nâng tầm vị thế thương hiệu.",
        deliverables: [
          "Ý tưởng sáng tạo, Storyboard & Shooting Board chi tiết",
          "Đội ngũ đạo diễn, DOP, ánh sáng & thiết bị 4K/6K",
          "Hậu kỳ dựng phim, VFX, Color Grading & Sound Design",
        ],
      },
      {
        title: "Sản xuất Hệ thống Short-Form Video (TikTok/Reels)",
        description:
          "Vận hành mô hình sản xuất video ngắn số lượng lớn nhưng vẫn giữ vững chất lượng hình ảnh và tính chuyển đổi cho kênh bán hàng/xây thương hiệu cá nhân.",
        deliverables: [
          "Tuyến kịch bản bắt trend & chuẩn cấu trúc giữ chân người xem",
          "Quay dựng trọn gói định kỳ theo tháng",
          "Tối ưu định dạng đa nền tảng (TikTok, Reels, YouTube Shorts)",
        ],
      },
      {
        title: "Nhiếp ảnh Thương mại, Lookbook & Livestream Studio",
        description:
          "Chụp ảnh sản phẩm, không gian kiến trúc, chân dung ban lãnh đạo và thiết lập vận hành phiên livestream thương mại chuyên nghiệp.",
        deliverables: [
          "Concept Art Direction & Styling đạo cụ",
          "Chỉnh sửa hậu kỳ chuẩn in ấn & thương mại điện tử",
          "Phòng thu Livestream ánh sáng chuẩn studio",
        ],
      },
    ],
    idealFor: [
      "Doanh nghiệp cần phim giới thiệu chuyên nghiệp để tiếp cận đối tác, nhà đầu tư",
      "Thương hiệu bán lẻ, F&B, bất động sản cần bộ tư liệu hình ảnh & video chạy quảng cáo chuyển đổi cao",
      "CEO, chuyên gia và nhãn hàng cần xây kênh TikTok/YouTube bài bản",
    ],
    synergyNote:
      "Trực tiếp cung cấp tài nguyên hình ảnh & video chuẩn chuyển đổi cho các chiến dịch tại LATIO Agency và LATIO Event.",
  },
  {
    id: "branding",
    code: "06",
    slug: "latio-branding",
    name: "LATIO Branding & Design",
    shortName: "Branding",
    domainLabel: "branding.latio.com.vn",
    category: "Chiến lược & Thiết kế Thương hiệu",
    tagline: "Chiến lược Thương hiệu, Bộ Nhận diện & Hệ thống Thiết kế Độc bản",
    summary:
      "Định hình bản sắc thương hiệu khác biệt và trường tồn thông qua tư vấn định vị, thiết kế hệ thống nhận diện đồng bộ, bao bì sản phẩm và Brand Guideline chuẩn quốc tế.",
    heroDescription:
      "LATIO Branding & Design xây dựng nền móng bản sắc vững chắc trước khi doanh nghiệp tăng tốc truyền thông — giúp thương hiệu được nhận diện tức thì, ghi nhớ sâu sắc và nâng cao biên lợi nhuận.",
    image: "/images/unit-branding.svg",
    accentFrom: "#1E40AF",
    accentTo: "#4338CA",
    badgeColor: "bg-slate-100 text-slate-800 border-slate-300",
    featured: false,
    metrics: [
      { value: "150+", label: "Bộ nhận diện thương hiệu hoàn thiện" },
      { value: "18+", label: "Lĩnh vực & ngành hàng chuyên sâu" },
      { value: "100%", label: "Bàn giao chuẩn đăng ký bảo hộ" },
    ],
    highlights: [
      "Chiến lược Định vị & Tái định vị Thương hiệu",
      "Thiết kế Logo & Hệ thống Nhận diện Đồng bộ",
      "Thiết kế Bao bì 2D/3D & Hệ thống POSM",
      "Hồ sơ Năng lực & Brand Guideline chuẩn quốc tế",
    ],
    services: [
      {
        title: "Chiến lược Thương hiệu & Rebranding",
        description:
          "Nghiên cứu thị trường, phân tích đối thủ, xác định kiến trúc thương hiệu (Brand Architecture) và thông điệp định vị sắc bén.",
        deliverables: [
          "Báo cáo nghiên cứu định vị & chân dung khách hàng",
          "Cấu trúc thương hiệu mẹ - con & câu chuyện thương hiệu",
          "Hệ thống Slogan, Tagline & Giọng nói thương hiệu",
        ],
      },
      {
        title: "Thiết kế Logo & Bộ Nhận diện Thương hiệu",
        description:
          "Sáng tạo biểu trưng độc bản cùng toàn bộ hệ sinh thái ứng dụng văn phòng, ấn phẩm truyền thông số và tài liệu quy chuẩn Brand Guideline.",
        deliverables: [
          "Ý tưởng thiết kế Logo có chiều sâu câu chuyện",
          "Hệ thống màu sắc, typography, họa tiết nhận diện",
          "Sổ tay quy chuẩn sử dụng thương hiệu (Brand Guideline)",
        ],
      },
      {
        title: "Thiết kế Bao bì, Hồ sơ Năng lực & Ấn phẩm Cao cấp",
        description:
          "Nâng tầm giá trị cảm nhận của sản phẩm trên kệ hàng và tăng sức thuyết phục trong các buổi đấu thầu, gọi vốn doanh nghiệp.",
        deliverables: [
          "Thiết kế bao bì nhãn mác, hộp quà & mockup 3D",
          "Company Profile, Brochure & Báo cáo thường niên",
          "Tư vấn chất liệu gia công và giám sát in ấn",
        ],
      },
    ],
    idealFor: [
      "Doanh nghiệp khởi tạo thương hiệu mới hoặc mở rộng sang mô hình hệ sinh thái tập đoàn",
      "Thương hiệu lâu năm cần tái định vị trẻ trung, hiện đại để mở rộng tệp khách hàng",
      "Nhãn hàng tiêu dùng, mỹ phẩm, F&B cần nâng cấp bao bì chuẩn xuất khẩu & bán lẻ hiện đại",
    ],
    synergyNote:
      "Định hình chuẩn mực thẩm mỹ cho toàn bộ ấn phẩm website (LATIO Tech), sân khấu sự kiện (LATIO Event) và chiến dịch truyền thông (LATIO Agency).",
  },
];

export function getDivisionBySlug(slug: string): Division | undefined {
  return DIVISIONS.find((d) => d.slug === slug);
}
