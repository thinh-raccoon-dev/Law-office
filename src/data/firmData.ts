export interface PracticeArea {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  scope: string[];
  typicalSituation: string;
  leadPartner: string;
}

export interface LegalMatter {
  id: string;
  category: 'Doanh nghiệp' | 'Tranh tụng' | 'Bất động sản';
  year: string;
  sector: string;
  title: string;
  outcome: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface PartnerProfile {
  id: string;
  name: string;
  role: string;
  barInfo: string;
  specialty: string;
  photo: string;
  photoAlt: string;
  education: string[];
  languages: string;
  experienceYears: string;
  bio: string[];
  representativeCases: string[];
}

export interface EthicsPrinciple {
  title: string;
  description: string;
}

export interface ClientEndorsement {
  quote: string;
  authorRole: string;
  organization: string;
}

export interface LegalInsight {
  id: string;
  topic: string;
  publishedAt: string;
  readingTime: string;
  title: string;
  excerpt: string;
  author: string;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaway: string;
}

export const FIRM_INFO = {
  shortName: 'An Thịnh',
  fullName: 'Văn phòng Luật sư An Thịnh & Cộng sự',
  licenseNumber: 'Giấy ĐKHĐ số 01021846/TP/ĐKHĐ do Sở Tư pháp cấp',
  barAssociation: 'Thành viên Đoàn Luật sư TP. Hà Nội & Liên đoàn Luật sư Việt Nam',
  phoneDisplay: '024 3942 8868',
  phoneHref: 'tel:+842439428868',
  hotlineDisplay: '0912 684 218',
  hotlineHref: 'tel:+84912684218',
  email: 'lienhe@anthinhlaw.vn',
  workingHours: 'Thứ Hai – Thứ Sáu: 08:30 – 17:30 (Tiếp nhận lịch hẹn ngoài giờ theo yêu cầu)',
  offices: [
    {
      city: 'Văn phòng Hà Nội',
      address: 'Tầng 12, Tòa nhà Pacific Place, 83B Lý Thường Kiệt, Quận Hoàn Kiếm, Hà Nội',
    },
    {
      city: 'Chi nhánh TP. Hồ Chí Minh',
      address: 'Tầng 9, Tòa nhà Deutsches Haus, 33 Lê Duẩn, Quận 1, TP. Hồ Chí Minh',
    },
  ],
  credentials: [
    {
      value: '16 năm',
      label: 'Kinh nghiệm tư vấn doanh nghiệp và tranh tụng thương mại',
    },
    {
      value: '430+',
      label: 'Hồ sơ giao dịch, hợp đồng và vụ việc được giải quyết trọn vẹn',
    },
    {
      value: '100%',
      label: 'Hồ sơ được rà soát trực tiếp bởi luật sư thành viên từ bước đầu',
    },
  ],
  disclaimer:
    'Các thông tin đăng tải trên trang web này chỉ mang tính chất tham khảo chung, không cấu thành ý kiến tư vấn pháp lý chính thức và không làm phát sinh quan hệ luật sư – khách hàng trước khi hai bên ký kết hợp đồng dịch vụ pháp lý.',
};

export const NAV_LINKS = [
  { href: '#linh-vuc', label: 'Lĩnh vực hành nghề' },
  { href: '#vu-viec', label: 'Vụ việc tiêu biểu' },
  { href: '#quy-trinh', label: 'Quy trình làm việc' },
  { href: '#doi-ngu', label: 'Đội ngũ luật sư' },
  { href: '#an-pham', label: 'Phân tích pháp lý' },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'doanh-nghiep',
    title: 'Pháp luật Doanh nghiệp & Mua bán sáp nhập (M&A)',
    shortTitle: 'Doanh nghiệp & M&A',
    summary:
      'Đồng hành cùng hội đồng quản trị và nhà đầu tư trong toàn bộ vòng đời doanh nghiệp: từ cấu trúc vốn, thỏa thuận cổ đông đến thẩm định pháp lý chuyên sâu trước khi giải ngân.',
    scope: [
      'Thẩm định pháp lý (Legal Due Diligence) cho bên mua và bên bán trong giao dịch M&A',
      'Soạn thảo, đàm phán thỏa thuận cổ đông, hợp đồng chuyển nhượng vốn và điều lệ công ty',
      'Tư vấn thành lập doanh nghiệp FDI, điều chỉnh Giấy chứng nhận đăng ký đầu tư (IRC)',
      'Dịch vụ phòng pháp chế thuê ngoài định kỳ cho doanh nghiệp sản xuất và công nghệ',
    ],
    typicalSituation:
      'Doanh nghiệp chuẩn bị gọi vốn vòng mới, tái cấu trúc sở hữu cổ đông sáng lập hoặc tiếp nhận nhà đầu tư chiến lược nước ngoài.',
    leadPartner: 'LS. Trần Minh Quân',
  },
  {
    id: 'tranh-tung',
    title: 'Tranh tụng Thương mại & Trọng tài',
    shortTitle: 'Tranh tụng & Trọng tài',
    summary:
      'Đại diện bảo vệ quyền và lợi ích hợp pháp tại Tòa án nhân dân các cấp và Trung tâm Trọng tài Quốc tế Việt Nam (VIAC), ưu tiên chiến lược chứng cứ chặt chẽ và kiểm soát thiệt hại thực tế.',
    scope: [
      'Giải quyết tranh chấp hợp đồng thương mại, phân phối, đại lý và mua bán hàng hóa',
      'Tranh chấp nội bộ giữa cổ đông, thành viên góp vốn và người quản lý doanh nghiệp',
      'Đại diện thương lượng tiền tố tụng, hòa giải thương mại và thi hành án dân sự',
      'Yêu cầu công nhận và cho thi hành phán quyết trọng tài tại Việt Nam',
    ],
    typicalSituation:
      'Đối tác vi phạm nghĩa vụ thanh toán giá trị lớn, tranh chấp phạt vi phạm hợp đồng hoặc mâu thuẫn quyền kiểm soát trong công ty.',
    leadPartner: 'LS. Lê Hoàng Nam',
  },
  {
    id: 'bat-dong-san',
    title: 'Bất động sản, Đất đai & Xây dựng',
    shortTitle: 'Bất động sản & Xây dựng',
    summary:
      'Kiểm soát rủi ro pháp lý dự án bất động sản, hợp đồng tổng thầu xây dựng (FIDIC) và bảo vệ quyền sử dụng đất trong giao dịch có giá trị lớn.',
    scope: [
      'Rà soát pháp lý dự án bất động sản, chuyển nhượng quyền sử dụng đất và thuê đất khu công nghiệp',
      'Soạn thảo và giải quyết tranh chấp hợp đồng thi công xây dựng, tư vấn giám sát, tổng thầu EPC',
      'Tư vấn thủ tục xin cấp phép đầu tư, điều chỉnh quy hoạch và nghĩa vụ tài chính đất đai',
      'Giải quyết tranh chấp quyền sử dụng đất, đặt cọc và hợp đồng mua bán nhà ở hình thành trong tương lai',
    ],
    typicalSituation:
      'Chủ đầu tư hoặc nhà thầu cần khóa chặt điều khoản thanh toán, bảo lãnh, tiến độ hoặc xử lý vướng mắc pháp lý đất khu công nghiệp.',
    leadPartner: 'LS. Nguyễn Khánh Chi',
  },
  {
    id: 'so-huu-tri-tue',
    title: 'Sở hữu trí tuệ & Pháp lý Công nghệ',
    shortTitle: 'Sở hữu trí tuệ',
    summary:
      'Xác lập quyền bảo hộ tài sản vô hình, hợp đồng chuyển giao công nghệ và xử lý hành vi xâm phạm nhãn hiệu, bản quyền phần mềm trên môi trường số.',
    scope: [
      'Đăng ký bảo hộ nhãn hiệu, kiểu dáng công nghiệp, quyền tác giả trong nước và quốc tế (Madrid)',
      'Soạn thảo hợp đồng nhượng quyền thương mại (Franchise), cấp phép sử dụng (Licensing) và bảo mật NDA',
      'Xử lý xâm phạm nhãn hiệu, tên miền, cạnh tranh không lành mạnh qua biện pháp hành chính và tòa án',
      'Tư vấn tuân thủ bảo vệ dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP',
    ],
    typicalSituation:
      'Doanh nghiệp mở rộng hệ thống nhượng quyền, phát hiện đối thủ đăng ký trùng nhãn hiệu hoặc cần chuẩn hóa hồ sơ bảo vệ dữ liệu khách hàng.',
    leadPartner: 'LS. Nguyễn Khánh Chi',
  },
  {
    id: 'lao-dong',
    title: 'Lao động & Tuân thủ Nội bộ',
    shortTitle: 'Lao động & Tuân thủ',
    summary:
      'Xây dựng khung quản trị nhân sự chặt chẽ, phòng ngừa tranh chấp lao động tập thể và xử lý an toàn các quyết định kỷ luật hoặc tái cơ cấu nhân sự.',
    scope: [
      'Soạn thảo và đăng ký nội quy lao động, thỏa ước lao động tập thể, hợp đồng bảo mật và không cạnh tranh',
      'Tư vấn phương án sử dụng lao động khi sáp nhập, tinh gọn bộ máy hoặc chấm dứt hợp đồng cấp quản lý',
      'Thủ tục giấy phép lao động, thẻ tạm trú cho chuyên gia và lãnh đạo người nước ngoài',
      'Đại diện doanh nghiệp làm việc với Thanh tra Lao động và giải quyết tranh chấp tại Tòa án',
    ],
    typicalSituation:
      'Doanh nghiệp cần tái cơ cấu nhân sự đúng quy trình luật định để tránh rủi ro bị tuyên chấm dứt hợp đồng lao động trái pháp luật.',
    leadPartner: 'LS. Trần Minh Quân',
  },
  {
    id: 'dan-su-tai-san',
    title: 'Tài sản Cá nhân, Thừa kế & Gia đình',
    shortTitle: 'Tài sản & Thừa kế',
    summary:
      'Tư vấn kín đáo, thấu đáo các vấn đề thừa kế, phân chia tài sản có yếu tố nước ngoài và lập kế hoạch chuyển giao tài sản gia đình giữa các thế hệ.',
    scope: [
      'Tư vấn soạn thảo di chúc hợp pháp, phân chia di sản thừa kế và khai nhận di sản',
      'Thỏa thuận chế độ tài sản vợ chồng trước và trong thời kỳ hôn nhân',
      'Giải quyết tranh chấp quyền nuôi con và phân chia tài sản doanh nghiệp, bất động sản phức tạp',
      'Đại diện ủy quyền thực hiện thủ tục pháp lý cho người Việt Nam định cư ở nước ngoài',
    ],
    typicalSituation:
      'Gia đình cần lập phương án chuyển giao cổ phần, bất động sản rõ ràng hoặc xử lý tranh chấp di sản có nhiều bên liên quan.',
    leadPartner: 'LS. Lê Hoàng Nam',
  },
];

export const SELECTED_MATTERS: LegalMatter[] = [
  {
    id: 'm-01',
    category: 'Doanh nghiệp',
    year: '2026',
    sector: 'Sản xuất công nghiệp',
    title: 'Tư vấn bên mua trong thương vụ nhận chuyển nhượng 65% cổ phần nhà máy cơ khí chính xác tại Bắc Ninh',
    outcome: 'Hoàn tất thẩm định pháp lý trong 28 ngày, cấu trúc điều khoản giữ lại thanh toán (Escrow) xử lý triệt để 4 rủi ro đất đai và môi trường.',
  },
  {
    id: 'm-02',
    category: 'Tranh tụng',
    year: '2025',
    sector: 'Xây dựng & Hạ tầng',
    title: 'Đại diện nhà thầu chính trong vụ tranh chấp thanh toán khối lượng phát sinh trị giá 48 tỷ đồng tại VIAC',
    outcome: 'Hội đồng Trọng tài chấp nhận 92% yêu cầu khởi kiện và bác toàn bộ yêu cầu phạt chậm tiến độ của bị đơn.',
  },
  {
    id: 'm-03',
    category: 'Bất động sản',
    year: '2025',
    sector: 'Bất động sản khu công nghiệp',
    title: 'Rà soát pháp lý và đàm phán hợp đồng thuê lại 12 ha đất khu công nghiệp cho tập đoàn điện tử Hàn Quốc',
    outcome: 'Điều chỉnh thành công cơ chế điều chỉnh phí hạ tầng và điều kiện bàn giao mặt bằng, rút ngắn tiến độ cấp IRC xuống 3 tuần.',
  },
  {
    id: 'm-04',
    category: 'Tranh tụng',
    year: '2024',
    sector: 'Thương mại & Phân phối',
    title: 'Bảo vệ nhóm cổ đông thiểu số trong tranh chấp hủy nghị quyết Đại hội đồng cổ đông vi phạm trình tự triệu tập',
    outcome: 'Tòa án tuyên hủy nghị quyết bất hợp lệ và hai bên đạt thỏa thuận mua lại cổ phần theo định giá độc lập.',
  },
  {
    id: 'm-05',
    category: 'Doanh nghiệp',
    year: '2024',
    sector: 'Công nghệ & Bán lẻ',
    title: 'Chuẩn hóa bộ hợp đồng nhượng quyền thương mại và hồ sơ tuân thủ bảo vệ dữ liệu cá nhân cho chuỗi 75 cửa hàng',
    outcome: 'Hoàn tất đăng ký hoạt động nhượng quyền, đồng bộ 14 biểu mẫu vận hành và chính sách dữ liệu theo Nghị định 13/2023/NĐ-CP.',
  },
  {
    id: 'm-06',
    category: 'Bất động sản',
    year: '2024',
    sector: 'Khách hàng cá nhân',
    title: 'Giải quyết tranh chấp ranh giới và công nhận quyền sở hữu khu đất thừa kế tại Hà Nội có yếu tố nước ngoài',
    outcome: 'Đạt hòa giải thành tại giai đoạn sơ thẩm, các đồng thừa kế hoàn tất thủ tục sang tên Giấy chứng nhận sau 5 tháng.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Tiếp nhận & Cam kết bảo mật',
    description:
      'Trao đổi sơ bộ trong vòng 24 giờ làm việc để nắm rõ bối cảnh vụ việc, kiểm tra xung đột lợi ích và ký thỏa thuận bảo mật thông tin (NDA) nếu hồ sơ yêu cầu.',
    deliverable: 'Xác nhận không xung đột lợi ích & biên bản tiếp nhận hồ sơ',
  },
  {
    step: '02',
    title: 'Phân tích hồ sơ & Đánh giá rủi ro',
    description:
      'Luật sư thành viên trực tiếp đọc tài liệu gốc, đối chiếu quy định pháp luật hiện hành và án lệ liên quan để chỉ rõ điểm mạnh, điểm yếu và các kịch bản pháp lý.',
    deliverable: 'Bản đánh giá sơ bộ cơ sở pháp lý và mức độ rủi ro',
  },
  {
    step: '03',
    title: 'Đề xuất phương án & Báo phí rõ ràng',
    description:
      'Trình bày lộ trình hành động cụ thể theo từng mốc thời gian cùng biểu phí cố định hoặc theo giờ, không phát sinh chi phí ẩn ngoài thỏa thuận.',
    deliverable: 'Thư đề xuất dịch vụ và Hợp đồng dịch vụ pháp lý minh bạch',
  },
  {
    step: '04',
    title: 'Triển khai đại diện & Báo cáo định kỳ',
    description:
      'Thực hiện soạn thảo, đàm phán hoặc tham gia tố tụng theo đúng kế hoạch; gửi báo cáo tiến độ bằng văn bản định kỳ và tham vấn trước mọi quyết định trọng yếu.',
    deliverable: 'Hồ sơ hoàn chỉnh, báo cáo tiến độ từng giai đoạn & lưu trữ bảo mật',
  },
];

export const PARTNERS: PartnerProfile[] = [
  {
    id: 'tran-minh-quan',
    name: 'LS. Trần Minh Quân',
    role: 'Luật sư Điều hành',
    barInfo: 'Đoàn Luật sư TP. Hà Nội',
    specialty: 'Doanh nghiệp, M&A và Quản trị rủi ro',
    photo: '/images/partner-1.jpg',
    photoAlt: 'Chân dung Luật sư Điều hành Trần Minh Quân',
    education: [
      'Thạc sĩ Luật Thương mại Quốc tế – Đại học Luật Hà Nội',
      'Chứng chỉ Hành nghề Luật sư – Học viện Tư pháp',
    ],
    languages: 'Tiếng Việt, Tiếng Anh',
    experienceYears: '18 năm kinh nghiệm',
    bio: [
      'Luật sư Trần Minh Quân sáng lập Văn phòng Luật sư An Thịnh & Cộng sự sau hơn một thập kỷ hành nghề tại các hãng luật thương mại hàng đầu tại Hà Nội.',
      'Ông trực tiếp phụ trách các giao dịch mua bán sáp nhập, tái cấu trúc sở hữu và cố vấn pháp lý thường xuyên cho hội đồng quản trị của nhiều tập đoàn sản xuất, phân phối và doanh nghiệp có vốn đầu tư nước ngoài.',
    ],
    representativeCases: [
      'Tư vấn bên mua trong giao dịch chuyển nhượng cổ phần nhà máy cơ khí trị giá 18 triệu USD tại Bắc Ninh.',
      'Tái cấu trúc thỏa thuận cổ đông và cơ chế kiểm soát tài chính cho tập đoàn logistics 3 miền.',
      'Cố vấn pháp chế thường xuyên cho 12 doanh nghiệp FDI Nhật Bản và Singapore tại miền Bắc.',
    ],
  },
  {
    id: 'nguyen-khanh-chi',
    name: 'LS. Nguyễn Khánh Chi',
    role: 'Luật sư Thành viên cấp cao',
    barInfo: 'Đoàn Luật sư TP. Hồ Chí Minh',
    specialty: 'Bất động sản, Xây dựng và Sở hữu trí tuệ',
    photo: '/images/partner-2.jpg',
    photoAlt: 'Chân dung Luật sư Thành viên Nguyễn Khánh Chi',
    education: [
      'Thạc sĩ Luật Kinh tế (LL.M) – University of Melbourne',
      'Cử nhân Luật – Đại học Luật TP. Hồ Chí Minh',
    ],
    languages: 'Tiếng Việt, Tiếng Anh',
    experienceYears: '14 năm kinh nghiệm',
    bio: [
      'Luật sư Nguyễn Khánh Chi có nền tảng chuyên sâu về pháp lý dự án bất động sản, hợp đồng xây dựng theo mẫu chuẩn quốc tế FIDIC và bảo hộ tài sản trí tuệ.',
      'Bà được các chủ đầu tư và doanh nghiệp bán lẻ đánh giá cao nhờ khả năng soạn thảo hợp đồng chặt chẽ, cân bằng được giữa kiểm soát rủi ro và tốc độ thương mại của giao dịch.',
    ],
    representativeCases: [
      'Đàm phán hợp đồng thuê lại 12 ha đất khu công nghiệp và hồ sơ cấp IRC cho nhà đầu tư Hàn Quốc.',
      'Soạn thảo bộ hợp đồng tổng thầu EPC cho dự án nhà máy năng lượng mặt trời áp mái tại Đồng Nai.',
      'Xây dựng khung hợp đồng nhượng quyền và tuân thủ dữ liệu cá nhân cho hệ thống 75 cửa hàng bán lẻ.',
    ],
  },
  {
    id: 'le-hoang-nam',
    name: 'LS. Lê Hoàng Nam',
    role: 'Luật sư Thành viên, Trưởng ban Tranh tụng',
    barInfo: 'Đoàn Luật sư TP. Hà Nội',
    specialty: 'Tranh tụng Thương mại, Trọng tài và Tài sản',
    photo: '/images/partner-3.jpg',
    photoAlt: 'Chân dung Luật sư Thành viên Lê Hoàng Nam',
    education: [
      'Cử nhân Luật – Đại học Luật Hà Nội',
      'Khóa đào tạo Trọng tài thương mại quốc tế – CIArb',
    ],
    languages: 'Tiếng Việt, Tiếng Anh',
    experienceYears: '15 năm kinh nghiệm',
    bio: [
      'Luật sư Lê Hoàng Nam trực tiếp lãnh đạo bộ phận giải quyết tranh chấp, đại diện khách hàng trong hơn 120 vụ án thương mại, xây dựng, cổ đông và thừa kế phức tạp tại Tòa án nhân dân và Trọng tài thương mại.',
      'Phương pháp tiếp cận của ông chú trọng thiết lập hệ thống chứng cứ từ sớm, đánh giá thực tế khả năng thi hành án và ưu tiên thương lượng khi mang lại lợi ích kinh tế cao hơn cho thân chủ.',
    ],
    representativeCases: [
      'Đại diện nhà thầu xây dựng thắng kiện vụ tranh chấp quyết toán 48 tỷ đồng tại Trung tâm Trọng tài VIAC.',
      'Bảo vệ nhóm cổ đông thiểu số hủy nghị quyết Đại hội đồng cổ đông vi phạm trình tự luật định.',
      'Hòa giải thành công nhiều vụ việc phân chia di sản bất động sản có đồng thừa kế định cư ở nước ngoài.',
    ],
  },
];

export const ETHICS_PRINCIPLES: EthicsPrinciple[] = [
  {
    title: 'Bảo mật thông tin tuyệt đối',
    description:
      'Mọi tài liệu, dữ liệu tài chính và trao đổi của khách hàng được lưu trữ phân quyền nghiêm ngặt theo nghĩa vụ bảo mật của Luật Luật sư.',
  },
  {
    title: 'Không xung đột lợi ích',
    description:
      'Mỗi yêu cầu mới đều được rà soát chéo trên hệ thống trước khi tiếp nhận nhằm bảo đảm sự độc lập và trung thành tuyệt đối với quyền lợi thân chủ.',
  },
  {
    title: 'Đánh giá thẳng thắn, phí dịch vụ rõ ràng',
    description:
      'Chúng tôi nói rõ cả thuận lợi lẫn rủi ro pháp lý ngay từ buổi tư vấn đầu tiên, không hứa hẹn kết quả thiếu cơ sở và luôn báo phí thành văn bản trước khi triển khai.',
  },
];

export const CLIENT_ENDORSEMENTS: ClientEndorsement[] = [
  {
    quote:
      'Điểm tôi đánh giá cao nhất ở An Thịnh là sự điềm tĩnh và thực tế. Khi doanh nghiệp gặp tranh chấp hợp đồng lớn, các luật sư không chỉ trích dẫn điều luật mà đưa ra đúng 3 phương án kèm rủi ro tài chính để ban giám đốc quyết định nhanh.',
    authorRole: 'Tổng Giám đốc',
    organization: 'Doanh nghiệp Sản xuất Thiết bị Công nghiệp tại Bắc Ninh',
  },
  {
    quote:
      'Hồ sơ thẩm định pháp lý được trình bày mạch lạc, chỉ rõ điểm nào bắt buộc phải sửa trước khi ký và điểm nào có thể thương lượng. Nhờ vậy thương vụ đầu tư của chúng tôi đóng giao dịch đúng hạn.',
    authorRole: 'Giám đốc Đầu tư',
    organization: 'Quỹ Đầu tư Tư nhân tại TP. Hồ Chí Minh',
  },
];

export const LEGAL_INSIGHTS: LegalInsight[] = [
  {
    id: 'hop-dong-chuyen-nhuong-bds',
    topic: 'Bất động sản',
    publishedAt: '14/10/2026',
    readingTime: '4 phút đọc',
    title: 'Năm điểm kiểm tra pháp lý bắt buộc trước khi đặt cọc nhận chuyển nhượng nhà đất',
    excerpt:
      'Nhiều tranh chấp đặt cọc phát sinh không phải từ giá bán mà từ tình trạng quy hoạch, đồng sở hữu hoặc nghĩa vụ thế chấp chưa được đối chiếu ở giai đoạn đầu.',
    author: 'LS. Nguyễn Khánh Chi',
    sections: [
      {
        heading: '1. Kiểm tra tính liên tục của quyền sở hữu và tình trạng hôn nhân',
        body: 'Giấy chứng nhận đứng tên một cá nhân không đồng nghĩa tài sản đó là tài sản riêng. Bên mua cần kiểm tra thời điểm tạo lập tài sản so với giấy đăng ký kết hôn, giấy xác nhận tình trạng hôn nhân hoặc văn bản thỏa thuận tài sản riêng đã được công chứng.',
      },
      {
        heading: '2. Đối chiếu hiện trạng thực tế với sơ đồ thửa đất và thông tin quy hoạch',
        body: 'Phần diện tích xây dựng vượt ranh giới, lối đi chung chưa được thể hiện trên sổ hoặc khu đất nằm trong kế hoạch sử dụng đất hằng năm có thể khiến giao dịch bị từ chối đăng bộ. Nên thực hiện trích lục thông tin quy hoạch bằng văn bản tại cơ quan địa chính địa phương.',
      },
      {
        heading: '3. Gắn điều kiện giải ngân với mốc giải chấp và bàn giao hồ sơ gốc',
        body: 'Hợp đồng đặt cọc cần quy định rõ thời hạn chấm dứt thế chấp ngân hàng, trách nhiệm nộp thuế phí, điều kiện hoàn cọc khi không thể công chứng do nguyên nhân khách quan và cơ chế phạt vi phạm cân xứng cho cả hai bên.',
      },
    ],
    takeaway:
      'Chi phí rà soát hồ sơ trước khi đặt cọc luôn nhỏ hơn rất nhiều so với tổn thất tài chính và thời gian khi phải khởi kiện đòi lại tiền cọc.',
  },
  {
    id: 'tranh-chap-co-dong',
    topic: 'Doanh nghiệp',
    publishedAt: '28/09/2026',
    readingTime: '5 phút đọc',
    title: 'Phòng ngừa bế tắc cổ đông khi doanh nghiệp bắt đầu mở rộng quy mô',
    excerpt:
      'Giai đoạn sáng lập thường dựa trên sự tin tưởng cá nhân, nhưng khi dòng tiền tăng trưởng, thiếu cơ chế biểu quyết và rút vốn rõ ràng dễ dẫn đến đình trệ điều hành.',
    author: 'LS. Trần Minh Quân',
    sections: [
      {
        heading: '1. Tách bạch vai trò cổ đông góp vốn và người điều hành trực tiếp',
        body: 'Điều lệ công ty và thỏa thuận cổ đông cần phân định rõ danh mục giao dịch mà Giám đốc được tự quyết so với các quyết định phải có chấp thuận của Hội đồng quản trị hoặc Đại hội đồng cổ đông (vay vốn, thế chấp tài sản, giao dịch với bên liên quan).',
      },
      {
        heading: '2. Thiết kế điều khoản xử lý bế tắc (Deadlock) và định giá chuyển nhượng',
        body: 'Đối với công ty có tỷ lệ sở hữu ngang bằng (như 50/50), cần quy định trước phương pháp thuê tổ chức thẩm định giá độc lập hoặc quyền ưu tiên mua lại để tránh tình trạng hai nhóm cổ đông khóa quyền ký kết của doanh nghiệp.',
      },
      {
        heading: '3. Lưu trữ đầy đủ biên bản họp và chứng từ góp vốn',
        body: 'Trong thực tiễn tranh tụng, phần lớn nghị quyết bị Tòa án tuyên hủy xuất phát từ lỗi hình thức: gửi thông báo mời họp không đúng thời hạn hoặc thiếu chữ ký chủ tọa và thư ký cuộc họp.',
      },
    ],
    takeaway:
      'Thỏa thuận cổ đông tốt nhất là thỏa thuận được soạn thảo khi các nhà sáng lập vẫn đang đồng thuận cao nhất.',
  },
  {
    id: 'hop-dong-thuong-mai-viac',
    topic: 'Tranh tụng',
    publishedAt: '09/09/2026',
    readingTime: '4 phút đọc',
    title: 'Cách soạn điều khoản giải quyết tranh chấp để tránh vô hiệu khi xảy ra sự cố',
    excerpt:
      'Một điều khoản chọn trọng tài viết thiếu tên chính xác của trung tâm hoặc chọn đồng thời cả Tòa án lẫn Trọng tài có thể kéo dài vụ việc thêm nhiều tháng.',
    author: 'LS. Lê Hoàng Nam',
    sections: [
      {
        heading: '1. Tránh điều khoản chọn trùng lặp giữa Tòa án và Trọng tài',
        body: 'Nhiều hợp đồng mẫu ghi “giải quyết tại Trọng tài hoặc Tòa án có thẩm quyền”. Quy định mơ hồ này thường dẫn đến tranh cãi về thẩm quyền ngay từ vòng đầu, gây tốn kém án phí và thời gian của bên đi kiện.',
      },
      {
        heading: '2. Ghi chính xác tên trung tâm trọng tài, địa điểm và ngôn ngữ',
        body: 'Nếu lựa chọn Trọng tài thương mại, cần ghi đầy đủ tên pháp lý chính thức của trung tâm trọng tài, luật áp dụng, số lượng trọng tài viên (1 hoặc 3) và địa điểm tiến hành tố tụng để phán quyết không gặp rủi ro bị yêu cầu hủy.',
      },
      {
        heading: '3. Chuẩn hóa kênh thông báo chính thức trong hợp đồng',
        body: 'Ghi nhận rõ địa chỉ nhận văn bản, email công vụ và thời điểm được coi là đã nhận thông báo giúp bảo đảm giá trị chứng cứ cho toàn bộ thư nhắc nợ, thông báo vi phạm và thông báo chấm dứt hợp đồng sau này.',
      },
    ],
    takeaway:
      'Điều khoản cuối cùng của hợp đồng thường bị đọc lướt nhất khi ký kết, nhưng lại là điều khoản quyết định hiệu lực bảo vệ khi tranh chấp xảy ra.',
  },
];
