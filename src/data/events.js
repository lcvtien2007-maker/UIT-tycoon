/**
 * events.js — Toàn bộ nội dung sự kiện, đối thoại, lựa chọn
 * Cấu trúc: mỗi event có id, chapter, year, dialogue, choices
 * choices[].effect sẽ được áp dụng vào GameState
 */

export const EVENTS = [

  // =============================================
  // PROLOGUE — Lựa chọn khởi đầu
  // =============================================
  {
    id: 'prologue_start',
    chapter: 0,
    year: 2005,
    title: 'Ngày đầu tiên',
    portrait: 'rector',
    dialogue: [
      'Ngày 24 tháng 6 năm 2005.',
      'Một trường đại học mới ra đời tại TP.HCM — Trường Đại học Công nghệ Thông tin, ĐHQG-HCM.',
      'Bạn là Hiệu trưởng đầu tiên. Trong tay: một tòa nhà thuê, 12 giảng viên, 500 sinh viên khóa đầu, và ngân sách vừa đủ sống sót qua năm đầu.',
      'Không ai biết 20 năm sau trường này sẽ trở thành gì. Chỉ có bạn quyết định điều đó.',
    ],
    question: 'Với ngân sách eo hẹp của năm đầu tiên, bạn ưu tiên điều gì?',
    choices: [
      {
        text: 'Tuyển giảng viên học vị cao',
        subtext: '+Uy tín học thuật, -Ngân sách',
        effect: {
          reputation: 10, budget: -800, faculty: 3,
          karma: { academic: 5 },
          flags: {}
        },
        flagSet: 'startingPath:academic',
      },
      {
        text: 'Xây phòng lab & cơ sở vật chất',
        subtext: '+Hạnh phúc SV, -Ngân sách',
        effect: {
          happiness: 10, budget: -1000,
          karma: { community: 3, partner: 2 },
          flags: {}
        },
        flagSet: 'startingPath:practical',
      },
      {
        text: 'Học bổng thu hút sinh viên giỏi',
        subtext: '+Sinh viên, +Cộng đồng, -Ngân sách',
        effect: {
          students: 100, happiness: 8, budget: -600,
          karma: { community: 5 },
          flags: {}
        },
        flagSet: 'startingPath:community',
      },
    ],
  },

  // =============================================
  // CHAPTER 1 — 2005-2008: Những viên gạch đầu tiên
  // =============================================
  {
    id: 'ch1_accreditation',
    chapter: 1,
    year: 2006,
    title: 'Kiểm định chương trình đào tạo',
    portrait: 'ministry',
    dialogue: [
      'Bộ GD&ĐT yêu cầu kiểm định chương trình đào tạo.',
      '"Bạn còn 6 tháng. Chương trình hiện tại chưa hoàn chỉnh — thiếu 3 môn học cốt lõi theo chuẩn quốc gia."',
      'Giảng viên trưởng khoa CNPM gõ cửa phòng bạn: "Thưa Hiệu trưởng, chúng ta cần quyết định ngay."',
    ],
    question: 'Làm thế nào để vượt qua đợt kiểm định này?',
    choices: [
      {
        text: 'Tự xây dựng chương trình chuẩn',
        subtext: 'Mất thời gian nhưng tự chủ hoàn toàn',
        effect: {
          reputation: 8, budget: -400, happiness: -5,
          karma: { academic: 3, integrity: 3 },
        },
      },
      {
        text: 'Hợp tác với ĐHQG để dùng chung chương trình',
        subtext: 'Nhanh hơn, ít tốn kém hơn',
        effect: {
          reputation: 5, budget: -100,
          karma: { partner: 2, academic: 1 },
        },
      },
      {
        text: 'Thuê chuyên gia tư vấn nước ngoài',
        subtext: 'Chất lượng cao, chi phí cao',
        effect: {
          reputation: 12, budget: -900,
          karma: { academic: 5, global: 2 },
        },
      },
    ],
  },
  {
    id: 'ch1_first_club',
    chapter: 1,
    year: 2007,
    title: 'CLB lập trình đầu tiên',
    portrait: 'student',
    dialogue: [
      'Một giảng viên trẻ — thầy Minh, vừa về từ Đại học Quốc gia Singapore — gõ cửa phòng bạn.',
      '"Thưa Hiệu trưởng, tôi muốn thành lập CLB lập trình cho sinh viên. Chỉ cần một phòng máy và vài bộ máy tính cũ."',
      '"Tôi tin đây là nơi sinh ra những sản phẩm công nghệ đầu tiên của trường."',
      'Ngân sách đang eo hẹp. Nhưng ánh mắt thầy Minh có điều gì đó thực sự chân thành.',
    ],
    question: 'Bạn hỗ trợ CLB lập trình của thầy Minh như thế nào?',
    choices: [
      {
        text: 'Cấp phòng máy + ngân sách nhỏ',
        subtext: '+Cộng đồng, -Ngân sách',
        effect: {
          happiness: 8, budget: -200,
          karma: { community: 4 },
          flags: { hasFirstClub: true },
        },
      },
      {
        text: 'Cho phép nhưng không có ngân sách',
        subtext: 'CLB tự vận hành, hạn chế phát triển',
        effect: {
          happiness: 3,
          karma: { community: 1 },
        },
      },
      {
        text: 'Từ chối — tập trung vào học thuật chính thức',
        subtext: '+Ổn định ngắn hạn, mất cơ hội dài hạn',
        effect: {
          happiness: -5, reputation: 2,
          karma: { academic: 1, community: -3 },
        },
      },
    ],
  },
  {
    id: 'ch1_corp_sponsor',
    chapter: 1,
    year: 2008,
    title: 'Đề nghị tài trợ từ doanh nghiệp nước ngoài',
    portrait: 'executive',
    dialogue: [
      'Một tập đoàn IT Nhật Bản tiếp cận, muốn tài trợ xây phòng lab trị giá 2 tỷ đồng.',
      'Điều kiện: họ được quyền tuyển dụng ưu tiên 30% sinh viên tốt nghiệp mỗi năm.',
      '"Đây là cơ hội tốt cho sinh viên — việc làm đảm bảo, lương tốt ngay khi ra trường."',
      'Trưởng phòng đào tạo thì lo ngại: "Nếu đồng ý, sinh viên sẽ bị định hướng chỉ để phục vụ một công ty."',
    ],
    question: 'Bạn phản hồi đề nghị tài trợ như thế nào?',
    choices: [
      {
        text: 'Chấp nhận toàn bộ điều kiện',
        subtext: '+2 tỷ ngay, nhưng SV bị ràng buộc',
        effect: {
          budget: 2000, reputation: 5, happiness: 5,
          karma: { partner: 8, academic: -3, integrity: -2 },
          flags: { hasPartnerLab: true, corpMonopoly: true },
        },
      },
      {
        text: 'Từ chối — giữ độc lập học thuật',
        subtext: 'Thiếu vốn nhưng tự do phát triển',
        effect: {
          budget: -200,
          karma: { academic: 4, integrity: 4, partner: -1 },
        },
      },
      {
        text: 'Đàm phán lại điều khoản',
        subtext: 'Chỉ khả thi nếu uy tín ≥ 45',
        condition: { reputation: 45 },
        effect: {
          budget: 1500, reputation: 8,
          karma: { partner: 5, academic: 2, integrity: 3 },
          flags: { hasPartnerLab: true, corpMonopoly: false },
        },
        failEffect: {
          budget: -100,
          dialogue: 'Họ từ chối đàm phán — uy tín trường chưa đủ để có vị thế thương lượng.',
        },
      },
    ],
  },

  // =============================================
  // CHAPTER 2 — 2009-2012: Thời kỳ bùng nổ
  // =============================================
  {
    id: 'ch2_crisis_news',
    chapter: 2,
    year: 2010,
    title: 'Khủng hoảng truyền thông',
    portrait: 'reporter',
    dialogue: [
      'Một bài báo trên mạng lan truyền chóng mặt:',
      '"Sinh viên UIT tốt nghiệp ra không xin được việc — thực tế phũ phàng từ những người trong cuộc."',
      'Thực ra chỉ 3 trường hợp đặc biệt, nhưng mạng xã hội khuếch đại lên thành "đại dịch thất nghiệp".',
      'Điện thoại của bạn rung liên tục. Phụ huynh lo lắng. Giảng viên bất an.',
    ],
    question: 'Bạn phản ứng với khủng hoảng truyền thông như thế nào?',
    choices: [
      {
        text: 'Họp báo công khai, công bố số liệu thực',
        subtext: 'Minh bạch + mất thời gian xử lý',
        effect: {
          reputation: -5, happiness: 3, budget: -150,
          karma: { integrity: 5, community: 2 },
        },
      },
      {
        text: 'Im lặng — sóng gió sẽ tự qua',
        subtext: 'Ngắn hạn ổn, dài hạn nguy hiểm',
        effect: {
          reputation: -12, happiness: -8,
          karma: { integrity: -4 },
        },
      },
      {
        text: 'Phản bác và tấn công nguồn tin',
        subtext: 'Quyết liệt nhưng rủi ro cao',
        effect: {
          reputation: -8, happiness: -5,
          karma: { integrity: -6, community: -2 },
        },
      },
    ],
  },
  {
    id: 'ch2_overload_solution',
    chapter: 2,
    year: 2011,
    title: 'Giải quyết quá tải sinh viên',
    portrait: 'rector',
    dialogue: [
      'Số sinh viên đã tăng gấp đôi — phòng học thiếu, giảng viên quá tải, hệ thống quản lý lạc hậu.',
      'Ba giải pháp được đề xuất trong cuộc họp Ban Giám hiệu.',
      'Bạn nhìn quanh bàn — mọi ánh mắt đều đang chờ quyết định.',
    ],
    question: 'Giải pháp nào để xử lý tình trạng quá tải?',
    choices: [
      {
        text: 'Tăng học phí + giới hạn tuyển sinh',
        subtext: '+Chất lượng, -Cơ hội bình đẳng',
        effect: {
          budget: 800, reputation: 8, happiness: -10,
          karma: { academic: 4, community: -4 },
        },
      },
      {
        text: 'Mở rộng nhanh, thuê GV thỉnh giảng',
        subtext: '+Quy mô, nhưng chất lượng không đều',
        effect: {
          students: 200, budget: -300, reputation: -5,
          karma: { partner: 3, academic: -3 },
          flags: { adjunctCrisis: true },
        },
      },
      {
        text: 'Học bổng + giữ quy mô, nâng chất chậm',
        subtext: 'Con đường khó nhất, ổn định nhất',
        effect: {
          budget: -500, reputation: 6, happiness: 8,
          karma: { community: 5, academic: 2, integrity: 2 },
        },
      },
    ],
  },
  {
    id: 'ch2_alumni_return',
    chapter: 2,
    year: 2012,
    title: 'Cựu sinh viên trở về',
    portrait: 'alumni',
    dialogue: [
      'Anh Hùng — sinh viên khóa đầu tiên — vừa về từ Nhật sau 5 năm làm việc tại Sony.',
      '"Thưa thầy, em muốn giúp trường xây chương trình trao đổi sinh viên quốc tế. Em có mạng lưới ở Tokyo, Osaka."',
      '"Chúng ta có thể bắt đầu nhỏ — 5 sinh viên/năm sang Nhật thực tập."',
    ],
    question: 'Bạn hỗ trợ sáng kiến của anh Hùng như thế nào?',
    choices: [
      {
        text: 'Đầu tư đầy đủ + bổ nhiệm anh làm điều phối',
        subtext: '+Quốc tế hoá, -Ngân sách',
        effect: {
          budget: -400, reputation: 12, students: 20,
          karma: { global: 6, community: 4 },
          flags: { hasAlumniNetwork: true, hasExchangeProgram: true },
        },
      },
      {
        text: 'Hỗ trợ nhỏ, để anh tự vận hành',
        subtext: 'Phát triển chậm nhưng không tốn nhiều',
        effect: {
          budget: -100, reputation: 5,
          karma: { global: 2, community: 2 },
          flags: { hasAlumniNetwork: true },
        },
      },
      {
        text: 'Chưa ưu tiên ngay lúc này',
        subtext: 'Mất cơ hội quốc tế hoá sớm',
        effect: {
          karma: { global: -1 },
        },
      },
    ],
  },

  // =============================================
  // CHAPTER 3 — 2013-2017: Thập kỷ trưởng thành
  // =============================================
  {
    id: 'ch3_faculty_scholarship',
    chapter: 3,
    year: 2014,
    title: 'Học bổng nghiên cứu sinh nước ngoài',
    portrait: 'faculty',
    dialogue: [
      'Cô Lan — giảng viên xuất sắc nhất khoa AI — nhận được học bổng nghiên cứu sinh 3 năm tại NUS Singapore.',
      '"Thưa Hiệu trưởng, em muốn xin phép đi. Nhưng em hiểu trường đang cần em..."',
      'Nếu để cô đi, trường mất người giỏi nhất 3 năm.',
      'Nếu giữ lại, cô ấy sẽ mất cơ hội sự nghiệp tốt nhất đời mình.',
    ],
    question: 'Quyết định về cô Lan?',
    choices: [
      {
        text: 'Cho đi — với điều kiện cam kết về',
        subtext: 'Cô trở về 2017 với mạng lưới QT rộng',
        effect: {
          happiness: 5, reputation: 5,
          karma: { global: 5, integrity: 3, community: 2 },
          flags: { facultySentAbroad: true },
        },
      },
      {
        text: 'Giữ lại — trường đang cần',
        subtext: 'Cô mất động lực, nghỉ sau 2 năm',
        effect: {
          reputation: -8, happiness: -5,
          karma: { academic: -3, integrity: -3, community: -2 },
        },
      },
      {
        text: 'Đồng ý và tuyển người thay thế ngay',
        subtext: 'Tốn ngân sách nhưng không gián đoạn',
        effect: {
          budget: -600, reputation: 3,
          karma: { global: 4, integrity: 2 },
          flags: { facultySentAbroad: true },
        },
      },
    ],
  },
  {
    id: 'ch3_enterprise_curriculum',
    chapter: 3,
    year: 2016,
    title: 'Hợp tác đào tạo theo đặt hàng',
    portrait: 'executive',
    dialogue: [
      'Một tập đoàn công nghệ lớn — top 5 Đông Nam Á — đề nghị hợp tác "đào tạo theo đặt hàng":',
      '"Chúng tôi trả toàn bộ chi phí. Sinh viên học chương trình riêng của chúng tôi. Ra trường được nhận ngay với mức lương khởi điểm 15 triệu."',
      'Ban Giám hiệu chia làm hai phe. Cuộc tranh luận kéo dài 3 tiếng.',
      'Quyết định thuộc về bạn.',
    ],
    question: 'Phản hồi đề nghị đào tạo theo đặt hàng?',
    choices: [
      {
        text: 'Đồng ý toàn bộ',
        subtext: '+Tài chính, nhưng UIT thành "trường nghề"',
        effect: {
          budget: 3000, reputation: -5, happiness: 10,
          karma: { partner: 10, academic: -8 },
          flags: { corporateFullPartner: true },
        },
      },
      {
        text: 'Từ chối — giữ bản sắc học thuật',
        subtext: 'Khó khăn tài chính 2016-2018',
        effect: {
          budget: -800,
          karma: { academic: 8, integrity: 5, partner: -2 },
        },
      },
      {
        text: 'Hợp tác có điều kiện (30% thời lượng)',
        subtext: 'Cân bằng giữa thực tiễn và học thuật',
        effect: {
          budget: 1200, reputation: 3, happiness: 5,
          karma: { partner: 5, academic: 2, integrity: 2 },
          flags: { corporatePartialPartner: true },
        },
      },
    ],
  },

  // =============================================
  // CHAPTER 4 — 2018-2021: Cơn bão & Thử thách
  // =============================================
  {
    id: 'ch4_scandal',
    chapter: 4,
    year: 2019,
    title: 'Tố cáo nội bộ',
    portrait: 'whistleblower',
    dialogue: [
      'Một giảng viên trẻ gõ cửa phòng bạn lúc 9 giờ tối.',
      '"Thưa Hiệu trưởng... Em không biết có nên nói không. Nhưng điểm thi của một số môn trong khoa CNTT đã bị can thiệp."',
      'Bạn điều tra — và thấy có thật.',
      'Người liên quan: thầy Thanh — trưởng khoa kỳ cựu nhất trường, 15 năm cống hiến.',
    ],
    question: 'Xử lý vụ việc liêm chính học thuật như thế nào?',
    choices: [
      {
        text: 'Xử lý công khai, minh bạch',
        subtext: '+Uy tín dài hạn, mất trưởng khoa',
        effect: {
          reputation: 15, happiness: -5, budget: -200,
          karma: { integrity: 10, community: 3 },
          flags: { scandalHandled: 'public' },
        },
      },
      {
        text: 'Xử lý nội bộ, im lặng',
        subtext: 'Ổn định ngắn hạn, rủi ro nếu lộ ra',
        effect: {
          reputation: -3,
          karma: { integrity: -8, community: -2 },
          flags: { scandalHandled: 'private', scandalRisk: true },
        },
      },
      {
        text: 'Điều tra kỹ trước khi quyết định',
        subtext: 'Mất thời gian nhưng đủ bằng chứng',
        effect: {
          reputation: 5, budget: -300,
          karma: { integrity: 5, academic: 2 },
          flags: { scandalHandled: 'investigated' },
        },
      },
    ],
  },
  {
    id: 'ch4_covid',
    chapter: 4,
    year: 2020,
    title: 'COVID-19 — Chuyển đổi khẩn cấp',
    portrait: 'ministry',
    dialogue: [
      'Tháng 3 năm 2020.',
      '"Toàn bộ các trường phải chuyển sang học online trong 2 tuần."',
      'Bạn nhìn vào màn hình — hệ thống học online của trường... chưa có.',
      '35,000 sinh viên đang chờ thông báo.',
    ],
    question: 'Ứng phó với COVID như thế nào?',
    choices: [
      {
        text: 'Triển khai Zoom + Google Classroom khẩn cấp',
        subtext: 'Nhanh nhưng không ổn định dài hạn',
        effect: {
          budget: -300, happiness: -10, reputation: -3,
          karma: { community: 2 },
        },
      },
      {
        text: 'Xây nền tảng LMS riêng — đầu tư dài hạn',
        subtext: 'Tốn kém nhưng độc lập về sau',
        effect: {
          budget: -1200, happiness: -15, reputation: 5,
          karma: { academic: 3, integrity: 2 },
          flags: { hasLMS: true },
        },
      },
      {
        text: 'Hợp tác với FPT/Coursera để dùng chung',
        subtext: 'Nhanh, rẻ, phụ thuộc bên ngoài',
        effect: {
          budget: -400, happiness: -5,
          karma: { partner: 3 },
        },
      },
    ],
  },
  {
    id: 'ch4_scholarship_crisis',
    chapter: 4,
    year: 2021,
    title: 'Khủng hoảng học bổng hậu COVID',
    portrait: 'student',
    dialogue: [
      'Hậu COVID — làn sóng sinh viên bỏ học vì khó khăn kinh tế ngày càng lớn.',
      '"Chúng em không thể tiếp tục đóng học phí..."',
      'Quỹ học bổng đã cạn. Ngân sách tổng thể eo hẹp sau 2 năm COVID.',
      'Đây là thử thách về giá trị cốt lõi của trường.',
    ],
    question: 'Nguồn lực cho sinh viên khó khăn?',
    choices: [
      {
        text: 'Kêu gọi alumni quyên góp',
        subtext: 'Hiệu quả tuỳ vào mạng lưới alumni đã xây',
        condition_bonus: { flag: 'hasAlumniNetwork', bonus: { budget: 800, happiness: 8, karma: { community: 5 } } },
        effect: {
          happiness: 3,
          karma: { community: 3 },
        },
      },
      {
        text: 'Vay ngân hàng thế chấp tài sản',
        subtext: 'Giải quyết ngay, áp lực tài chính về sau',
        effect: {
          budget: 1000, happiness: 8,
          karma: { community: 2, integrity: -1 },
          flags: { hasDebt: true },
        },
      },
      {
        text: 'Hợp tác doanh nghiệp đổi lấy tuyển dụng ưu tiên',
        subtext: 'Nhanh nhất nhưng mâu thuẫn triết lý',
        effect: {
          budget: 600, happiness: 5,
          karma: { partner: 5, integrity: -3, community: 1 },
        },
      },
    ],
  },

  // =============================================
  // CHAPTER 5 — 2022-2025: Về đích
  // =============================================
  {
    id: 'ch5_ranking',
    chapter: 5,
    year: 2023,
    title: 'Bảng xếp hạng quốc gia',
    portrait: 'rector',
    isNarrative: true,   // Không có lựa chọn — chỉ hiển thị kết quả
    dialogue: [
      'Xếp hạng đại học quốc gia được công bố.',
      '20 năm xây dựng — giờ là lúc nhìn lại.',
      '[Kết quả sẽ được tính từ toàn bộ quyết định của bạn trong 20 năm qua]',
    ],
  },
  {
    id: 'ch5_anniversary_event',
    chapter: 5,
    year: 2024,
    title: 'Lễ kỷ niệm 20 năm',
    portrait: 'student',
    dialogue: [
      'Một nhóm sinh viên gõ cửa phòng bạn, tay cầm bản kế hoạch dày 30 trang.',
      '"Thưa Hiệu trưởng, chúng em muốn tổ chức lễ kỷ niệm 20 năm — do chính sinh viên thiết kế."',
      '"Không phải từ trên xuống. Chúng em muốn kể câu chuyện của trường theo cách của chúng em."',
    ],
    question: 'Để sinh viên dẫn dắt lễ kỷ niệm?',
    choices: [
      {
        text: 'Ủng hộ hoàn toàn, giao trọng quyền cho SV',
        subtext: 'Lễ có hồn, đậm ký ức sinh viên',
        effect: {
          happiness: 12, reputation: 8,
          karma: { community: 6, integrity: 2 },
          flags: { studentLedAnniversary: true },
        },
      },
      {
        text: 'Cho phép nhưng Ban Giám hiệu giám sát',
        subtext: 'Cân bằng giữa sáng tạo và kiểm soát',
        effect: {
          happiness: 6, reputation: 4,
          karma: { community: 2 },
        },
      },
      {
        text: 'Tổ chức theo cách truyền thống',
        subtext: 'Hoành tráng hơn nhưng ít cảm xúc',
        effect: {
          reputation: 5, budget: -500,
          karma: { academic: 1 },
        },
      },
    ],
  },
  {
    id: 'ch5_merger',
    chapter: 5,
    year: 2025,
    title: 'Đề nghị sáp nhập — Quyết định cuối cùng',
    portrait: 'executive',
    dialogue: [
      'Một trường đại học nước ngoài top 100 thế giới liên hệ.',
      '"Chúng tôi muốn mở campus tại Việt Nam — và UIT là lựa chọn lý tưởng nhất."',
      '"Điều kiện: UIT giữ tên, nhưng mất quyền tự chủ hoàn toàn. Mọi quyết định lớn đều phải qua hội đồng quốc tế."',
      'Đây là quyết định không thể lấy lại. 20 năm bạn xây dựng — và đây là câu trả lời cuối cùng.',
    ],
    question: 'Tương lai của UIT?',
    isFinal: true,
    choices: [
      {
        text: 'Đồng ý sáp nhập',
        subtext: 'UIT gia nhập hệ thống đại học toàn cầu',
        effect: {
          flags: { mergerAccepted: true },
          karma: { global: 5 },
        },
      },
      {
        text: 'Từ chối — UIT là của Việt Nam',
        subtext: 'Độc lập, tương lai phụ thuộc nội lực',
        effect: {
          flags: { mergerAccepted: false },
          karma: { integrity: 5, community: 3 },
        },
      },
    ],
  },
];

// =============================================
// ENDING TEXTS
// =============================================
export const ENDINGS = {
  lighthouse: {
    title: 'Ngọn hải đăng',
    subtitle: 'UIT — Đại học nghiên cứu hàng đầu Đông Nam Á',
    color: 0x00d4aa,
    text: `Năm 2025. UIT đứng top 3 đại học kỹ thuật tại Việt Nam và lọt vào danh sách các trường CNTT hàng đầu Đông Nam Á.

Không phải vì bạn chọn con đường dễ. Bạn từ chối những thỏa hiệp dễ dãi, xử lý minh bạch những vụ việc khó, và đặt cược vào chất lượng học thuật khi mọi người đặt cược vào số lượng.

Cô Lan — người bạn đã cho đi học ở Singapore — trở về với mạng lưới quốc tế rộng lớn, kéo theo 3 dự án nghiên cứu hợp tác châu Á.

Sinh viên UIT được các công ty công nghệ lớn săn đón — không phải vì trường ký hợp đồng với ai, mà vì họ thực sự giỏi.

"Những gì bạn xây không phải một tòa nhà. Đó là một ngọn hải đăng."`,
  },
  silicon_valley: {
    title: 'Thung lũng Silicon thu nhỏ',
    subtitle: 'UIT — Trung tâm đào tạo nhân lực công nghệ',
    color: 0x7c3aed,
    text: `Năm 2025. UIT là trường có tỷ lệ sinh viên có việc làm cao nhất Việt Nam — 98% ngay sau khi tốt nghiệp.

Các tập đoàn công nghệ coi UIT như một "nhà máy nhân lực" đáng tin cậy. Campus tràn ngập các phòng lab, hackathon, workshop do doanh nghiệp tài trợ.

Nhưng đôi khi, trong những buổi tối muộn, bạn tự hỏi: UIT đang đào tạo những người giải quyết vấn đề hay những người thực thi mệnh lệnh?

Một thứ bạn biết chắc: sinh viên UIT có công việc tốt, cuộc sống tốt. Đó không phải điều tệ.`,
  },
  bridge: {
    title: 'Cầu nối',
    subtitle: 'UIT — Nơi học thuật gặp gỡ thực tiễn',
    color: 0x2563eb,
    text: `Năm 2025. UIT không xuất sắc ở một hướng nào — nhưng được kính trọng ở tất cả.

Bạn đã học cách nói "có" và "không" đúng lúc. Hợp tác với doanh nghiệp nhưng không để họ định nghĩa trường. Xây cộng đồng alumni nhưng không phụ thuộc vào họ. Theo đuổi học thuật nhưng không xa rời thực tế.

UIT trở thành mô hình mà nhiều trường đại học mới muốn học hỏi: cân bằng giữa nghiên cứu và ứng dụng, giữa lý thuyết và thực hành.

"Không phải ngọn hải đăng sáng nhất. Nhưng là cây cầu vững chắc nhất."`,
  },
  globalization_good: {
    title: 'Công dân toàn cầu',
    subtitle: 'UIT — Campus quốc tế đầu tiên tại Việt Nam',
    color: 0x0ea5e9,
    text: `Năm 2025. UIT chính thức trở thành campus của một đại học top 100 thế giới tại Việt Nam.

Sinh viên UIT giờ có bằng được công nhận toàn cầu. Cơ hội trao đổi, học bổng quốc tế mở ra như chưa từng có.

20 năm bạn xây nền tảng đủ vững để đứng vào hệ thống toàn cầu — không mất đi bản sắc, mà là mang bản sắc đó ra thế giới.`,
  },
  golden_trap: {
    title: 'Cái bẫy vàng',
    subtitle: 'UIT — Câu chuyện của những cơ hội bị đánh mất',
    color: 0xf59e0b,
    text: `Năm 2025. UIT có cơ sở vật chất đẹp nhất, ngân sách lớn nhất — và mất dần cái hồn của một đại học thực thụ.

Trong những năm hợp tác toàn diện với doanh nghiệp, trường dần quên mất câu hỏi cơ bản: đại học để làm gì?

Sinh viên có việc làm. Nhưng nhiều người trong số họ cảm thấy trống rỗng — được huấn luyện để thực thi, không được học để suy nghĩ.

"Đổi linh hồn lấy vàng — đó không phải thương vụ tốt."`,
  },
  struggling: {
    title: 'Hành trình chưa kết thúc',
    subtitle: 'UIT — 20 năm và những bài học còn dang dở',
    color: 0x6b7280,
    text: `Năm 2025. UIT vẫn là UIT — không lớn hơn mơ ước ban đầu, nhưng cũng không sụp đổ.

20 năm với vô số quyết định, vô số sai lầm, vô số bài học. Bạn đã không tìm được công thức hoàn hảo — nhưng ai nói quản lý đại học có công thức hoàn hảo?

Trường vẫn đang đứng. Sinh viên vẫn đang học. Và mỗi ngày mới là một cơ hội để làm tốt hơn hôm qua.

Đó, có lẽ, là thành công thực sự nhất.`,
  },
};
