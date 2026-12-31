/**
 * NGUỒN DUY NHẤT cho thông tin công ty. Mọi trang, schema, email, llms.txt đều lấy từ đây.
 * Đổi một chỗ là đổi toàn site. Khớp với latio.vn/gioi-thieu.
 */
export const COMPANY_INFO = {
  brandName: "LATIO",
  legalName: "Công ty TNHH Truyền thông và Công nghệ LATIO",
  companyName: "Công ty LATIO",
  domain: "latio.com.vn",
  taxId: "0402199339",
  founder: "Lê Văn Thạnh",
  founderTitle: "CEO & Founder",
  tagline: "Hệ sinh thái Đa dịch vụ Truyền thông, Công nghệ & Trải nghiệm Thương hiệu",
  headquarters: "86 Đoàn Văn Cừ, Phường Hòa Khánh, Thành phố Đà Nẵng, Việt Nam",
  hotlines: ["0868 651 224", "0899 180 086"],
  zaloUrl: "https://zalo.me/0868651224",
  email: "latiodigital@gmail.com",
  careersEmail: "tuyendung.latio@gmail.com",
  workingHours: "Thứ 2 - Thứ 7: 08:30 - 12:00, 14:00 - 18:00",
  responseTime: "24 giờ làm việc",
  serviceArea: "Đà Nẵng, Huế, Hội An và toàn quốc",
  foundedYear: 2020,
  socials: {
    website: "https://latio.com.vn",
    agency: "https://latio.vn",
    academy: "https://latioacademy.com",
    facebook: "https://www.facebook.com/latio.vn",
    instagram: "https://www.instagram.com/latio.vn/",
    youtube: "https://www.youtube.com/@latiovn",
    tiktok: "https://www.tiktok.com/@latioagency",
  },
};

export interface CompanyFact {
  value: string;
  label: string;
}

/**
 * Chỉ ghi con số đã công bố trên latio.vn và có thể chứng minh.
 * Không thêm số ước lượng: đối tác, báo chí và AI sẽ trích dẫn từ đây.
 */
export const COMPANY_FACTS: CompanyFact[] = [
  { value: "2020", label: "Năm thành lập tại Đà Nẵng" },
  { value: "100+", label: "Doanh nghiệp đã đồng hành" },
  { value: "20+", label: "Ngành nghề đã triển khai" },
  { value: "300+", label: "Fanpage đã xây dựng, vận hành" },
  { value: "~300", label: "Video ngắn sản xuất mỗi tháng" },
];

export interface ClientLogo {
  name: string;
  logo: string;
  industry: string;
}

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Mayy Rooftop Đà Nẵng", logo: "/images/clients/mayy-rooftop.jpg", industry: "F&B" },
  { name: "Ê Đê Coffee", logo: "/images/clients/ede-coffee.jpg", industry: "F&B" },
  { name: "Mira Beauty", logo: "/images/clients/mira-beauty.jpg", industry: "Làm đẹp" },
  { name: "Dana Sport", logo: "/images/clients/dana-sport.jpg", industry: "Thể thao" },
  { name: "Khu sinh thái Nam An", logo: "/images/clients/nam-an.jpg", industry: "Du lịch" },
  { name: "Như Nguyên Travel", logo: "/images/clients/nhu-nguyen.jpg", industry: "Lữ hành" },
  { name: "Anh ngữ Made", logo: "/images/clients/anh-ngu-made.jpg", industry: "Giáo dục" },
  { name: "BOSS Đà Nẵng", logo: "/images/clients/bossdoor.jpg", industry: "Nội thất & Xây dựng" },
];

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  location: string;
  industry: string;
  divisionSlugs: string[];
  divisionNames: string[];
  image: string;
  clientLogo?: string;
  year: string;
  scopeLabel: string;
  /** Kết quả đo được. Bắt buộc kèm resultSource. */
  results?: { value: string; label: string }[];
  resultPeriod?: string;
  resultSource?: string;
  /** Trang case study đầy đủ trên latio.vn */
  caseUrl?: string;
  gallery?: { src: string; caption: string }[];
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-boss-da-nang",
    slug: "boss-da-nang",
    title: "Phòng marketing đa kênh cho thương hiệu cửa cuốn BOSS Đà Nẵng",
    client: "BOSS Đà Nẵng",
    location: "Đà Nẵng",
    industry: "Nội thất & Xây dựng",
    divisionSlugs: ["latio-agency", "latio-media", "latio-tech-ai"],
    divisionNames: ["LATIO Agency", "LATIO Media", "LATIO Tech & AI"],
    image: "https://latio.vn/wp-content/uploads/2026/11/latio-fanpage-cua-cuon-bossdoor.jpg",
    clientLogo: "/images/clients/bossdoor.jpg",
    year: "2026",
    scopeLabel: "Phòng marketing trọn gói • Website • CRM",
    results: [
      { value: "611", label: "cuộc trò chuyện với khách hàng" },
      { value: "369,2K", label: "lượt xem nội dung" },
      { value: "~32.200đ", label: "chi phí quảng cáo mỗi cuộc trò chuyện" },
      { value: "159", label: "bài đăng trên fanpage" },
    ],
    resultPeriod: "8 tháng, 04 - 11/2026",
    resultSource: "Meta Business Suite",
    caseUrl: "https://latio.vn/du-an-boss-da-nang/",
    gallery: [
      { src: "https://latio.vn/wp-content/uploads/2026/12/latio-boss-video-cong-trinh-dong-bo.jpg", caption: "Video công trình đồng bộ nhận diện xanh - vàng" },
      { src: "https://latio.vn/wp-content/uploads/2026/12/latio-boss-tab-reels-fanpage.jpg", caption: "Một bộ khung hình bìa cho mọi thước phim" },
      { src: "https://latio.vn/wp-content/uploads/2026/12/latio-boss-website-bossdoordanang.jpg", caption: "Website bossdoordanang.com.vn nối với CRM" },
    ],
    summary:
      "LATIO vận hành cùng lúc fanpage, YouTube, TikTok, quảng cáo tin nhắn, website và CRM cho thương hiệu cửa cuốn, cửa cổng tự động tại Đà Nẵng.",
    challenge:
      "Khách mua cửa cuốn cân nhắc lâu, so sánh nhiều nơi và cần thấy công trình thật trước khi hỏi giá. Trong khi đó fanpage gần như đứng yên, chưa có video, chưa có website và chưa có nơi lưu thông tin khách đã liên hệ.",
    solution:
      "LATIO thay bài quảng cáo bằng video tư vấn quay ngay tại showroom và công trình, đo quảng cáo bằng số cuộc trò chuyện, rồi nối các kênh thành một vòng: mạng xã hội kéo khách, tin nhắn và Zalo tư vấn, website giữ niềm tin, CRM giữ khách.",
    deliverables: [
      "Vận hành fanpage, YouTube và TikTok đồng bộ nhận diện",
      "Video tư vấn sản phẩm tại showroom và công trình",
      "Quảng cáo tin nhắn, đo theo từng cuộc trò chuyện",
      "Website giới thiệu sản phẩm, dự án và hệ thống CRM",
    ],
  },
  {
    id: "case-pk-door",
    slug: "pk-door",
    title: "Marketing đa kênh và website bán hàng cho Cửa Nhựa Gỗ PK Door",
    client: "PK Door - Cửa Nhựa Gỗ Đà Nẵng",
    location: "Đà Nẵng",
    industry: "Nội thất & Xây dựng",
    divisionSlugs: ["latio-agency", "latio-media", "latio-tech-ai"],
    divisionNames: ["LATIO Agency", "LATIO Media", "LATIO Tech & AI"],
    image: "https://latio.vn/wp-content/uploads/2026/11/latio-fanpage-cua-nhua-go-pk-door.jpg",
    year: "2026",
    scopeLabel: "Phòng marketing trọn gói • Website",
    results: [
      { value: "1.301", label: "cuộc trò chuyện với khách hàng" },
      { value: "~17.700đ", label: "chi phí quảng cáo mỗi cuộc trò chuyện" },
      { value: "278,2K", label: "lượt xem nội dung" },
      { value: "89,9%", label: "tỷ lệ phản hồi tin nhắn" },
    ],
    resultPeriod: "6 tháng, 05 - 10/2026",
    resultSource: "Meta Business Suite",
    caseUrl: "https://latio.vn/du-an-pk-door/",
    gallery: [
      { src: "https://latio.vn/wp-content/uploads/2026/12/latio-pkdoor-bo-nhan-dien-do-trang.jpg", caption: "Bộ nhận diện đỏ - trắng trên từng bài đăng" },
      { src: "https://latio.vn/wp-content/uploads/2026/12/latio-pkdoor-cong-trinh-doi-ngu-dip-le.jpg", caption: "Công trình và đội ngũ kể bằng hình thật" },
      { src: "https://latio.vn/wp-content/uploads/2026/12/latio-pkdoor-website-cuanhuagodanangpkdoor.jpg", caption: "Website bán hàng và tuyển đại lý" },
    ],
    summary:
      "Một đội marketing đầy đủ cho doanh nghiệp sản xuất cửa nhựa gỗ, kèm website bán hàng và tuyển đại lý do LATIO xây dựng.",
    challenge:
      "PK Door cần đủ nội dung, thiết kế, video và quảng cáo nhưng không muốn xây phòng marketing nội bộ. Doanh nghiệp cũng chưa có website để khách và chủ thầu tìm hiểu trước khi liên hệ.",
    solution:
      "LATIO lấy xưởng sản xuất, đội thi công và công trình bàn giao làm chất liệu chính, tối ưu từng mẫu quảng cáo theo cuộc trò chuyện và dựng website nối với fanpage, Zalo, hotline.",
    deliverables: [
      "Kế hoạch nội dung và thiết kế đồng bộ trên fanpage",
      "Video ngắn cho Reels, YouTube Shorts và TikTok",
      "Quảng cáo tin nhắn, theo dõi chi phí mỗi cuộc trò chuyện",
      "Website bán hàng, catalogue và trang tuyển đại lý",
    ],
  },
  {
    id: "case-made-meihui",
    slug: "made-meihui",
    title: "Một đội vận hành sáu fanpage cho Anh ngữ MADE và Meihui",
    client: "Anh ngữ MADE & Meihui",
    location: "Đà Nẵng",
    industry: "Giáo dục & Đào tạo",
    divisionSlugs: ["latio-agency", "latio-media"],
    divisionNames: ["LATIO Agency", "LATIO Media"],
    image: "https://latio.vn/wp-content/uploads/2026/11/latio-fanpage-anh-ngu-made.jpg",
    clientLogo: "/images/clients/anh-ngu-made.jpg",
    year: "2026",
    scopeLabel: "Vận hành 6 fanpage • Video • Quảng cáo",
    results: [
      { value: "1,43 triệu", label: "lượt xem nội dung" },
      { value: "65,8K", label: "lượt theo dõi mới" },
      { value: "712", label: "cuộc trò chuyện tuyển sinh" },
      { value: "481", label: "bài đăng trên 6 fanpage" },
    ],
    resultPeriod: "4 tháng, 07 - 10/2026",
    resultSource: "Meta Business Suite, cộng 6 fanpage",
    caseUrl: "https://latio.vn/du-an-made-meihui/",
    gallery: [
      { src: "https://latio.vn/wp-content/uploads/2026/12/latio-made-meihui-bo-cuc-hinh-anh-dong-bo.jpg", caption: "Bố cục hình ảnh thống nhất giữa các trang" },
      { src: "https://latio.vn/wp-content/uploads/2026/12/latio-made-meihui-tab-reels-made.jpg", caption: "Chuỗi video lớp học và sự kiện" },
      { src: "https://latio.vn/wp-content/uploads/2026/12/latio-made-meihui-tuyen-sinh-su-kien-dip-le.jpg", caption: "Lịch tuyển sinh, sự kiện và dịp lễ" },
    ],
    summary:
      "LATIO giữ một nhịp nội dung chung cho trang chính và các trang chi nhánh của hai thương hiệu giáo dục tại Đà Nẵng.",
    challenge:
      "Hai thương hiệu, sáu fanpage, nhiều cơ sở. Phụ huynh và học viên cần thấy lớp học thật, giáo viên thật, và lịch khai giảng phải đến đúng người để ra đăng ký.",
    solution:
      "LATIO kể câu chuyện học viên thật, tăng nhịp đăng đều qua từng tháng và xây nền người theo dõi cho trang chi nhánh trước khi đẩy nội dung tại chỗ.",
    deliverables: [
      "Lịch nội dung chung cho 6 fanpage",
      "Video lớp học, câu chuyện học viên và recap sự kiện",
      "Thiết kế ấn phẩm tuyển sinh theo từng đợt khai giảng",
      "Quảng cáo tuyển sinh và theo dõi tin nhắn",
    ],
  },
  {
    id: "case-ghe-cong",
    slug: "ghe-cong",
    title: "Hợp tác truyền thông và công nghệ cùng nội thất Ghế Cộng",
    client: "Ghế Cộng",
    location: "Toàn quốc",
    industry: "Nội thất & Xây dựng",
    divisionSlugs: ["latio-agency", "latio-branding", "latio-tech-ai"],
    divisionNames: ["LATIO Agency", "LATIO Branding", "LATIO Tech & AI"],
    image: "https://latio.vn/wp-content/uploads/2026/11/du-an-ghecong-xanh-v2.jpg",
    year: "2023",
    scopeLabel: "Truyền thông • Thiết kế • Quảng cáo • Công nghệ",
    results: [
      { value: "500+", label: "đơn hàng khắp cả nước" },
      { value: "1+ năm", label: "đồng hành liên tục" },
    ],
    resultPeriod: "Hơn 1 năm hợp tác",
    resultSource: "Dữ liệu dự án LATIO x Ghế Cộng",
    caseUrl: "https://latio.vn/du-an-ghe-cong/",
    summary:
      "Hợp tác toàn diện với thương hiệu bàn ghế cho gia đình, quán cà phê, nhà hàng và khách sạn: từ hình ảnh, quảng cáo đến nền tảng đặt hàng.",
    challenge:
      "Ghế Cộng cần tăng nhận diện, đồng thời cải thiện quy trình đặt hàng, chăm sóc khách và quản lý đơn khi khách ở nhiều tỉnh thành.",
    solution:
      "Hai bên cùng lập kế hoạch, triển khai song song truyền thông và công nghệ, theo dõi từng hoạt động rồi điều chỉnh theo kết quả thực tế.",
    deliverables: [
      "Thiết kế, quảng cáo và nội dung mạng xã hội",
      "Nền tảng trực tuyến và quy trình đặt hàng",
      "Theo dõi, đánh giá và báo cáo theo giai đoạn",
    ],
  },
  {
    id: "case-mayy-rooftop",
    slug: "mayy-rooftop-da-nang",
    title: "Xây dựng Hình ảnh & Vận hành Truyền thông Đa kênh Mayy Rooftop",
    client: "Mayy Rooftop Đà Nẵng",
    location: "Đà Nẵng",
    industry: "F&B & Không gian Giải trí",
    divisionSlugs: ["latio-agency", "latio-media", "latio-branding"],
    divisionNames: ["LATIO Agency", "LATIO Media", "LATIO Branding"],
    image: "/images/projects/mayy-rooftop.jpg",
    clientLogo: "/images/clients/mayy-rooftop.jpg",
    year: "2026",
    scopeLabel: "Chăm sóc Fanpage • Thiết kế Ấn phẩm • Ads",
    summary:
      "Đồng bộ nhận diện hình ảnh không gian rooftop và thực đơn đồ uống, kết hợp chuỗi ấn phẩm chiến dịch theo mùa nhằm thu hút nhóm khách hàng trẻ và du khách tại Đà Nẵng.",
    challenge:
      "Thị trường quán cà phê & rooftop tại Đà Nẵng có mức độ cạnh tranh cao về không gian và trải nghiệm thị giác. Thương hiệu cần một ngôn ngữ hình ảnh trẻ trung, rõ cá tính riêng và hệ thống bài đăng nhất quán để giữ nhịp tương tác thường xuyên.",
    solution:
      "Đội ngũ LATIO Agency (latio.vn) phối hợp cùng bộ phận sáng tạo thiết lập tuyến nội dung xoay quanh trải nghiệm ngắm hoàng hôn, góc check-in thực tế và các chương trình ưu đãi theo khung giờ vàng, đi kèm bộ template thiết kế đồ họa riêng cho từng dòng thức uống.",
    deliverables: [
      "Kế hoạch nội dung & lịch xuất bản Fanpage định kỳ hàng tháng",
      "Bộ ấn phẩm đồ họa chương trình ưu đãi, menu mùa mới và sự kiện",
      "Chụp ảnh không gian thực tế & sản phẩm đồ uống chuẩn thẩm mỹ social",
      "Thiết lập và tối ưu chiến dịch quảng cáo tiếp cận khách hàng địa phương",
    ],
  },
  {
    id: "case-viettown-hoian",
    slug: "viettown-restaurant-hoi-an",
    title: "Truyền thông Bản sắc Văn hóa & Ẩm thực Phố cổ Viettown Hội An",
    client: "Viettown Restaurant - Hội An",
    location: "Hội An",
    industry: "Ẩm thực & Văn hóa Du lịch",
    divisionSlugs: ["latio-agency", "latio-branding", "latio-media"],
    divisionNames: ["LATIO Agency", "LATIO Branding", "LATIO Media"],
    image: "/images/projects/viettown-hoian.jpg",
    year: "2026",
    scopeLabel: "Chiến lược Nội dung • Đa nền tảng • Thiết kế",
    summary:
      "Tôn vinh giá trị ẩm thực truyền thống, tơ lụa và trải nghiệm làm đèn lồng phố cổ thông qua hệ thống nội dung đa nền tảng (Facebook, TikTok, Instagram, Zalo OA).",
    challenge:
      "Viettown sở hữu chiều sâu câu chuyện văn hóa và trải nghiệm ẩm thực đặc trưng tại Hội An, nhưng cần cách kể chuyện hiện đại, nhất quán giữa các điểm chạm số để tiếp cận tốt cả khách nội địa lẫn khách du lịch quốc tế.",
    solution:
      "LATIO xây dựng hệ thống nhận diện ấn phẩm mang sắc đỏ ấm và họa tiết truyền thống đương đại, tổ chức tuyến nội dung theo mùa lễ hội (Giáng sinh, Tết cổ truyền, workshop đèn lồng) đồng bộ trên 4 kênh truyền thông chủ lực.",
    deliverables: [
      "Tuyến nội dung kể chuyện văn hóa, ẩm thực và trải nghiệm làng nghề",
      "Hệ thống thiết kế ấn phẩm chiến dịch mùa lễ hội & thực đơn đặc biệt",
      "Đồng bộ hiển thị thương hiệu trên Facebook, TikTok, Instagram & Zalo OA",
      "Ghi hình hoạt động trải nghiệm khách đoàn và sự kiện tại nhà hàng",
    ],
  },
  {
    id: "case-nam-an-eco",
    slug: "khu-sinh-thai-nam-an",
    title: "Truyền thông Điểm đến & Sự kiện Trải nghiệm Khu sinh thái Nam An",
    client: "Khu sinh thái Nam An",
    location: "Đà Nẵng",
    industry: "Du lịch & Nghỉ dưỡng Sinh thái",
    divisionSlugs: ["latio-agency", "latio-event", "latio-media"],
    divisionNames: ["LATIO Agency", "LATIO Event", "LATIO Media"],
    image: "/images/projects/nam-an-eco.jpg",
    clientLogo: "/images/clients/nam-an.jpg",
    year: "2026",
    scopeLabel: "Truyền thông Điểm đến • Quay dựng • Sự kiện",
    summary:
      "Phát triển hệ thống nội dung trải nghiệm thiên nhiên, ẩm thực bản địa và các hoạt động vui chơi cuối tuần dành cho gia đình, nhóm bạn và khách đoàn doanh nghiệp.",
    challenge:
      "Điểm đến du lịch sinh thái cần truyền tải chân thực không khí trong lành, dịch vụ trọn gói cho đoàn thể và tạo lý do quay lại theo từng mùa trong năm.",
    solution:
      "Kết hợp năng lực sản xuất hình ảnh từ LATIO Media, kế hoạch truyền thông điểm đến của LATIO Agency và ý tưởng hoạt động điểm chạm từ LATIO Event để xây dựng chuỗi nội dung sống động, gần gũi.",
    deliverables: [
      "Bộ tư liệu ảnh & video giới thiệu không gian sinh thái, ẩm thực và khu vui chơi",
      "Quản trị Fanpage & tuyến bài tư vấn đặt bàn, tổ chức teambuilding, gala",
      "Thiết kế ấn phẩm truyền thông cho các dịp lễ và hoạt động cuối tuần",
      "Chiến dịch quảng cáo tiếp cận nhóm gia đình và doanh nghiệp tại miền Trung",
    ],
  },
  {
    id: "case-ede-coffee",
    slug: "ede-coffee",
    title: "Định hình Bản sắc Thị giác & Truyền thông Cộng đồng Ê Đê Coffee",
    client: "Ê Đê Coffee & Billiards",
    location: "Đà Nẵng",
    industry: "F&B & Giải trí",
    divisionSlugs: ["latio-branding", "latio-agency"],
    divisionNames: ["LATIO Branding", "LATIO Agency"],
    image: "/images/projects/ede-coffee.jpg",
    clientLogo: "/images/clients/ede-coffee.jpg",
    year: "2025",
    scopeLabel: "Nhận diện Social • Quản trị Kênh • Chiến dịch",
    summary:
      "Xây dựng phong cách hình ảnh đậm chất riêng kết hợp giữa không gian cà phê và giải trí billiards, tạo sự khác biệt rõ rệt trên mạng xã hội địa phương.",
    challenge:
      "Mô hình kết hợp cà phê và billiards cần truyền thông rõ ràng cả hai thế mạnh mà không làm rối thông điệp thương hiệu trên kênh online.",
    solution:
      "LATIO Branding chuẩn hóa bảng màu ấm đặc trưng và bố cục ấn phẩm thống nhất, đồng thời LATIO Agency vận hành lịch đăng bài xen kẽ giữa thức uống, không gian và các hoạt động giao lưu cộng đồng.",
    deliverables: [
      "Bộ khung nhận diện hình ảnh đăng tải trên mạng xã hội",
      "Thiết kế ấn phẩm menu, chương trình ưu đãi và giải đấu giao lưu",
      "Biên tập nội dung và chăm sóc tương tác Fanpage định kỳ",
    ],
  },
  {
    id: "case-truong-du-lich-hue",
    slug: "truong-du-lich-hue",
    title: "Truyền thông Giáo dục & Đồng hành Hoạt động Sinh viên Trường Du lịch Huế",
    client: "Trường Du lịch - Đại học Huế",
    location: "Huế",
    industry: "Giáo dục & Đào tạo",
    divisionSlugs: ["latio-agency", "latio-academy", "latio-event"],
    divisionNames: ["LATIO Agency", "LATIO Academy", "LATIO Event"],
    image: "/images/projects/truong-du-lich-hue.jpg",
    year: "2025",
    scopeLabel: "Truyền thông Tuyển sinh • Đào tạo • Sự kiện",
    summary:
      "Phát triển hệ thống ấn phẩm truyền thông học thuật hiện đại, trẻ trung phục vụ công tác tư vấn tuyển sinh và lan tỏa đời sống sinh viên ngành du lịch - khách sạn.",
    challenge:
      "Thông tin đào tạo và tuyển sinh cần được trình bày mạch lạc, tin cậy với phụ huynh nhưng vẫn đủ gần gũi, năng động để thu hút học sinh THPT thế hệ Gen Z.",
    solution:
      "LATIO tổ chức lại cấu trúc trình bày thông tin theo hướng trực quan hóa (infographic, bộ ảnh ngành học, câu chuyện sinh viên), kết hợp kinh nghiệm đào tạo thực chiến từ LATIO Academy.",
    deliverables: [
      "Bộ ấn phẩm giới thiệu ngành học, lộ trình nghề nghiệp và thông tin tuyển sinh",
      "Tuyến nội dung phản ánh hoạt động thực hành và sự kiện sinh viên",
      "Chuẩn hóa phong cách thiết kế đồng bộ trên kênh truyền thông số",
    ],
  },
  {
    id: "case-mira-beauty",
    slug: "mira-beauty",
    title: "Chiến dịch Nội dung & Chuyển đổi Lịch hẹn Mira Beauty",
    client: "Mira Beauty",
    location: "Đà Nẵng",
    industry: "Làm đẹp & Thẩm mỹ",
    divisionSlugs: ["latio-agency", "latio-media"],
    divisionNames: ["LATIO Agency", "LATIO Media"],
    image: "/images/projects/mira-beauty.jpg",
    clientLogo: "/images/clients/mira-beauty.jpg",
    year: "2025",
    scopeLabel: "Content Marketing • Hình ảnh Dịch vụ • Ads",
    summary:
      "Xây dựng niềm tin chuyên môn cho thương hiệu làm đẹp thông qua tuyến nội dung giáo dục khách hàng, hình ảnh dịch vụ tinh tế và phễu tư vấn đặt lịch hiệu quả.",
    challenge:
      "Ngành làm đẹp đòi hỏi sự chỉn chu cao về mặt hình ảnh, thông điệp an toàn - minh bạch và quy trình phản hồi tư vấn nhanh để chuyển đổi khách hàng đặt lịch trực tiếp.",
    solution:
      "LATIO Agency và LATIO Media tập trung sản xuất nội dung xoay quanh quy trình chăm sóc thực tế, phản hồi khách hàng và bộ ấn phẩm sang trọng, thanh lịch phù hợp định vị spa hiện đại.",
    deliverables: [
      "Tuyến nội dung kiến thức chăm sóc sắc đẹp và giới thiệu liệu trình",
      "Thiết kế hệ thống hình ảnh đồng nhất thẩm mỹ thương hiệu",
      "Triển khai chiến dịch quảng cáo tin nhắn và tối ưu kịch bản tư vấn",
    ],
  },
  {
    id: "case-dana-sport",
    slug: "dana-sport",
    title: "Phát triển Kênh Số & Nội dung Thương mại Dana Sport",
    client: "Dana Sport",
    location: "Đà Nẵng",
    industry: "Thể thao & Bán lẻ",
    divisionSlugs: ["latio-agency", "latio-tech-ai"],
    divisionNames: ["LATIO Agency", "LATIO Tech & AI"],
    image: "/images/projects/dana-sport.jpg",
    clientLogo: "/images/clients/dana-sport.jpg",
    year: "2025",
    scopeLabel: "Quản trị Kênh • Nội dung Sản phẩm • Tự động hóa",
    summary:
      "Làm mới diện mạo truyền thông cho hệ thống bán lẻ dụng cụ & trang phục thể thao, tối ưu trải nghiệm giới thiệu sản phẩm và hỗ trợ tư vấn khách hàng trực tuyến.",
    challenge:
      "Danh mục sản phẩm thể thao đa dạng mẫu mã cần cách trình bày sinh động, bắt mắt và quy trình tiếp nhận nhu cầu nhanh gọn để không bỏ lỡ khách mua hàng.",
    solution:
      "LATIO thiết kế bộ khung hình ảnh năng động theo từng bộ môn thể thao, xây dựng lịch đăng bài đều đặn và chuẩn hóa luồng tiếp nhận - phân loại tin nhắn khách hàng.",
    deliverables: [
      "Hệ thống ấn phẩm giới thiệu sản phẩm, bộ sưu tập mới và ưu đãi theo mùa",
      "Quản trị nội dung Fanpage và tối ưu hiển thị danh mục sản phẩm",
      "Tư vấn quy trình chăm sóc và phản hồi khách hàng trực tuyến",
    ],
  },
  {
    id: "case-nhu-nguyen-travel",
    slug: "nhu-nguyen-travel",
    title: "Hệ thống Ấn phẩm Tour & Truyền thông Lữ hành Như Nguyên Travel",
    client: "Như Nguyên Travel",
    location: "Đà Nẵng",
    industry: "Lữ hành & Dịch vụ Du lịch",
    divisionSlugs: ["latio-agency", "latio-branding"],
    divisionNames: ["LATIO Agency", "LATIO Branding"],
    image: "/images/projects/nhu-nguyen-travel.jpg",
    clientLogo: "/images/clients/nhu-nguyen.jpg",
    year: "2025",
    scopeLabel: "Ấn phẩm Lữ hành • Quản trị Fanpage • Ads Mùa vụ",
    summary:
      "Chuẩn hóa hệ thống ấn phẩm giới thiệu tour tuyến, dịch vụ xe du lịch và vận hành truyền thông đón đầu các mùa cao điểm du lịch miền Trung.",
    challenge:
      "Khách đặt tour và thuê xe du lịch thường so sánh nhanh về lịch trình, hình ảnh uy tín và độ rõ ràng của báo giá ngay từ lần xem bài viết đầu tiên.",
    solution:
      "LATIO thiết kế bố cục ấn phẩm dễ đọc, nổi bật điểm đến và tiện ích đi kèm, đồng thời triển khai tuyến nội dung cẩm nang du lịch giúp gia tăng niềm tin thương hiệu.",
    deliverables: [
      "Bộ template ấn phẩm giới thiệu lịch trình tour và dịch vụ vận tải",
      "Tuyến bài cẩm nang điểm đến và cập nhật ưu đãi theo mùa du lịch",
      "Tối ưu kênh tiếp nhận đặt tour qua Fanpage và Hotline/Zalo",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "latio-chinh-thuc-van-hanh-mo-hinh-he-sinh-thai-da-dich-vu",
    title: "Công ty LATIO vận hành mô hình Hệ sinh thái Đa dịch vụ tại latio.com.vn",
    category: "Tin Công ty",
    date: "02/12/2026",
    readTime: "4 phút đọc",
    author: "Ban Truyền thông Công ty LATIO",
    image: "/images/hero-hq.jpg",
    excerpt:
      "Từ nền tảng triển khai thực tế tại latio.vn và LATIO Academy, Công ty LATIO mở rộng cấu trúc thành 6 mảng dịch vụ chuyên biệt nhằm mang đến giải pháp đồng bộ cho doanh nghiệp.",
    content: [
      "Sau hành trình phát triển mạnh mẽ với mũi nhọn Digital Marketing tại latio.vn, Công ty TNHH Truyền thông và Công nghệ LATIO chính thức giới thiệu cổng thông tin hệ sinh thái đa dịch vụ tại latio.com.vn - quy tụ 6 mảng chuyên sâu gồm: LATIO Agency (latio.vn), LATIO Academy, LATIO Event, LATIO Tech & AI, LATIO Media & Studio và LATIO Branding & Design.",
      "Trong thực tế vận hành, nhiều doanh nghiệp gặp trở ngại khi phải làm việc cùng lúc với 4-5 nhà cung cấp tách biệt: một bên thiết kế nhận diện, một bên làm website, một bên quay chụp media, một bên tổ chức sự kiện và một đơn vị khác chạy quảng cáo. Sự rời rạc này dễ làm đứt gãy hình ảnh thương hiệu và tốn nhiều thời gian điều phối.",
      "Mô hình hệ sinh thái tích hợp tại Công ty LATIO giúp giải quyết bài toán đó: mỗi bộ phận vẫn chuyên sâu theo đúng nghề, nhưng dùng chung tiêu chuẩn thẩm mỹ, dữ liệu khách hàng và quy trình quản trị dự án - để khách hàng có thể chọn dịch vụ lẻ hoặc kết hợp trọn gói chỉ qua một đầu mối.",
      "Trong giai đoạn tiếp theo, LATIO tiếp tục đầu tư nâng cao chất lượng triển khai thực tế, mở rộng đào tạo ứng dụng tại LATIO Academy và nghiên cứu thêm các mảng dịch vụ bổ trợ theo nhu cầu doanh nghiệp.",
    ],
  },
  {
    slug: "toi-uu-hien-thi-thuong-hieu-seo-geo-aeo",
    title: "SEO, GEO & AEO: Doanh nghiệp cần chuẩn bị gì để giữ vững hiển thị tìm kiếm?",
    category: "Góc nhìn Chuyên môn",
    date: "24/11/2026",
    readTime: "5 phút đọc",
    author: "Đội ngũ Chiến lược LATIO Agency",
    image: "/images/unit-agency.jpg",
    excerpt:
      "Hành vi tìm kiếm đang thay đổi nhanh khi người dùng vừa tra cứu Google vừa hỏi trực tiếp các công cụ tổng hợp thông minh. Đây là 3 nền tảng doanh nghiệp cần củng cố sớm.",
    content: [
      "Thay vì chỉ lướt qua danh sách liên kết truyền thống, ngày càng nhiều khách hàng tìm câu trả lời tổng hợp nhanh về sản phẩm, dịch vụ và độ uy tín của thương hiệu trước khi liên hệ mua hàng.",
      "Tại LATIO Agency (latio.vn) và LATIO Tech & AI, chúng tôi tiếp cận tối ưu tìm kiếm theo 3 lớp bổ trợ: SEO đảm bảo tốc độ và cấu trúc kỹ thuật website, GEO củng cố độ nhất quán thông tin thực thể thương hiệu trên internet, và AEO trình bày nội dung rõ ràng, có giá trị thực để dễ được trích dẫn chính xác.",
      "Ba việc doanh nghiệp nên ưu tiên: (1) Chuẩn hóa thông tin pháp nhân, dịch vụ và dự án thực tế trên website chính thức; (2) Đầu tư bài viết chuyên môn, hướng dẫn thực tế thay vì nội dung sao chép; (3) Duy trì sự đồng bộ giữa website, Fanpage, báo chí và trải nghiệm thực tế tại điểm bán.",
    ],
  },
  {
    slug: "ket-hop-su-kien-va-truyen-thong-so-hieu-qua",
    title: "Kết nối Sự kiện Thực tế và Truyền thông Số: Cách kéo dài giá trị sau ngày diễn ra",
    category: "Sự kiện & Thương hiệu",
    date: "15/11/2026",
    readTime: "4 phút đọc",
    author: "Bộ phận LATIO Event & Media",
    image: "/images/unit-academy.jpg",
    excerpt:
      "Một sự kiện khai trương hay hội nghị khách hàng sẽ mang lại giá trị gấp nhiều lần nếu được chuẩn bị bài bản kịch bản ghi hình và kế hoạch lan tỏa trước - trong - sau chương trình.",
    content: [
      "Nhiều doanh nghiệp đầu tư rất kỹ cho sân khấu và khâu đón tiếp trong ngày diễn ra sự kiện, nhưng lại bỏ quên giai đoạn truyền thông trước sự kiện và khai thác tư liệu sau sự kiện.",
      "Khi LATIO Event phối hợp cùng LATIO Media và LATIO Agency ngay từ khâu lên ý tưởng, mọi hạng mục từ Key Visual, góc check-in, kịch bản quay phỏng vấn khách mời đến lịch đăng bài recap đều được tính toán đồng bộ.",
      "Nhờ vậy, tư liệu từ một ngày tổ chức sự kiện có thể tiếp tục phục vụ truyền thông thương hiệu, tuyển dụng và bán hàng trong nhiều tháng kế tiếp.",
    ],
  },
];

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const MILESTONES: Milestone[] = [
  {
    year: "2020",
    title: "Khởi nguồn Dịch vụ Tự phát",
    description:
      "Bắt đầu hành trình tại Đà Nẵng dưới hình thức nhóm dịch vụ tự phát, trực tiếp triển khai thiết kế, nội dung và hỗ trợ truyền thông số cho những khách hàng đầu tiên.",
  },
  {
    year: "2023",
    title: "Thành lập LATIO Agency (latio.vn)",
    description:
      "Chính thức thành lập LATIO Agency, chuẩn hóa quy trình cung cấp Phòng Marketing Thuê Ngoài, quản trị đa kênh, quảng cáo chuyển đổi và xây dựng thương hiệu số.",
  },
  {
    year: "2025",
    title: "Mở rộng LATIO Media & Studio",
    description:
      "Ra mắt bộ phận LATIO Media nhằm chủ động năng lực sản xuất hình ảnh thương mại, TVC, phim doanh nghiệp và hệ thống video ngắn chất lượng cao.",
  },
  {
    year: "10/2025",
    title: "Ra mắt LATIO Event",
    description:
      "Mở rộng sang mảng tổ chức sự kiện chuyên nghiệp - từ khai trương, lễ ra mắt thương hiệu, hội nghị khách hàng đến các chiến dịch activation trải nghiệm.",
  },
  {
    year: "2026",
    title: "Ra mắt LATIO Academy & Hệ sinh thái LATIO",
    description:
      "Chính thức vận hành học viện đào tạo thực chiến LATIO Academy (latioacademy.com) và hợp nhất toàn bộ các mảng dịch vụ dưới hệ sinh thái Công ty LATIO (latio.com.vn).",
  },
];

export interface CoreValue {
  code: string;
  title: string;
  subtitle: string;
  description: string;
}

export const CORE_VALUES: CoreValue[] = [
  {
    code: "01",
    title: "Thực chiến & Chỉn chu",
    subtitle: "Craft & Execution",
    description:
      "Mọi ấn phẩm, chiến dịch hay sự kiện đều được chăm chút từ chi tiết nhỏ nhất và bám sát bài toán kinh doanh thực tế của khách hàng.",
  },
  {
    code: "02",
    title: "Hợp lực Đa chuyên môn",
    subtitle: "Integrated Teamwork",
    description:
      "Các bộ phận chuyên biệt phối hợp chung một quy trình để thương hiệu khách hàng luôn nhất quán từ thiết kế, nội dung đến trải nghiệm thực tế.",
  },
  {
    code: "03",
    title: "Ứng dụng Công nghệ Thông minh",
    subtitle: "Practical Tech",
    description:
      "Khai thác công nghệ và tự động hóa một cách thực dụng để tăng tốc độ triển khai, tối ưu chi phí và minh bạch hiệu quả đầu tư.",
  },
  {
    code: "04",
    title: "Đồng hành Dài hạn",
    subtitle: "Trusted Partner",
    description:
      "Lắng nghe thẳng thắn, giữ cam kết tiến độ và xem sự phát triển bền vững của khách hàng là thước đo thành công của chính mình.",
  },
];

export interface JobOpening {
  id: string;
  title: string;
  division: string;
  divisionSlug: string;
  location: string;
  type: string;
  level: string;
  salary: string;
  summary: string;
}

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "account-executive",
    title: "Account Executive",
    division: "LATIO Agency",
    divisionSlug: "latio-agency",
    location: "Đà Nẵng",
    type: "Toàn thời gian",
    level: "Nhân viên",
    salary: "Thỏa thuận",
    summary:
      "Đầu mối làm việc với khách hàng: làm rõ yêu cầu, chuyển brief cho Content, Design, Media, theo dõi tiến độ và báo cáo kết quả định kỳ.",
  },
  {
    id: "sales-executive",
    title: "Sales Executive",
    division: "LATIO Agency",
    divisionSlug: "latio-agency",
    location: "Đà Nẵng",
    type: "Toàn thời gian",
    level: "Nhân viên",
    salary: "Lương cứng + hoa hồng",
    summary:
      "Tìm kiếm và tư vấn doanh nghiệp tại Đà Nẵng, Huế, Hội An, đề xuất gói dịch vụ phù hợp, chốt hợp đồng và bàn giao cho đội Account.",
  },
  {
    id: "social-media-executive",
    title: "Social Media Executive",
    division: "LATIO Agency",
    divisionSlug: "latio-agency",
    location: "Đà Nẵng",
    type: "Toàn thời gian",
    level: "Nhân viên",
    salary: "Thỏa thuận",
    summary:
      "Lên kế hoạch nội dung tháng cho fanpage, TikTok của khách hàng, viết bài và kịch bản video ngắn, đọc số liệu và đề xuất bài nên chạy quảng cáo.",
  },
  {
    id: "sales-intern",
    title: "Sales Intern",
    division: "LATIO Agency",
    divisionSlug: "latio-agency",
    location: "Đà Nẵng",
    type: "Thực tập",
    level: "Sinh viên năm 3, năm 4",
    salary: "Trao đổi khi phỏng vấn",
    summary:
      "Hỗ trợ đội Sales tìm và lọc khách tiềm năng, giới thiệu dịch vụ theo kịch bản và đi gặp khách cùng người có kinh nghiệm.",
  },
  {
    id: "social-media-intern",
    title: "Social Media Intern",
    division: "LATIO Agency",
    divisionSlug: "latio-agency",
    location: "Đà Nẵng",
    type: "Thực tập",
    level: "Sinh viên năm 3, năm 4",
    salary: "Trao đổi khi phỏng vấn",
    summary:
      "Hỗ trợ viết bài, lên ý tưởng nội dung, theo đội Media đi quay và tổng hợp xu hướng, số liệu bài đăng hằng tuần.",
  },
];

export const FUTURE_INITIATIVES = [
  {
    name: "LATIO Commerce",
    status: "Đang phát triển",
    description:
      "Giải pháp vận hành gian hàng thương mại điện tử đa kênh (Shopee, TikTok Shop, Social Commerce) và tối ưu bán lẻ trực tuyến.",
  },
  {
    name: "LATIO Partners",
    status: "Lộ trình mở rộng",
    description:
      "Mạng lưới đồng hành dài hạn về nguồn lực truyền thông, công nghệ và thương hiệu cùng các mô hình kinh doanh tiềm năng.",
  },
];
