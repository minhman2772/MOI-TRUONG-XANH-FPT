import { WasteItem, EnergyPatrolItem, QuizQuestion, LeaderboardEntry, PromptTemplate, GradeLevel } from '../types';

export const WASTE_ITEMS: WasteItem[] = [
  {
    id: 'w1',
    name: 'Vỏ chuối & thức ăn thừa',
    category: 'organic',
    categoryName: 'Rác Hữu Cơ',
    icon: '🍌',
    fact: 'Rác hữu cơ có thể ủ thành phân vi sinh giàu dinh dưỡng cho cây trồng trường học chỉ sau 30-45 ngày.'
  },
  {
    id: 'w2',
    name: 'Chai nhựa Lavie / C2',
    category: 'recyclable',
    categoryName: 'Rác Tái Chế',
    icon: '🧴',
    fact: 'Mỗi chai nhựa mất hơn 450 năm để phân hủy tự nhiên. Hãy tái chế để làm sợi vải hoặc chậu cây!'
  },
  {
    id: 'w3',
    name: 'Pin cũ đã qua sử dụng',
    category: 'hazardous',
    categoryName: 'Rác Nguy Hại',
    icon: '🔋',
    fact: 'Một viên pin cũ ngấm ra đất có thể làm ô nhiễm 500 lít nước ngầm hoặc 1m³ đất trong 50 năm!'
  },
  {
    id: 'w4',
    name: 'Vỏ hộp sữa giấy FPT',
    category: 'recyclable',
    categoryName: 'Rác Tái Chế',
    icon: '🧃',
    fact: 'Vỏ hộp sữa được cấu tạo từ nhôm và bột giấy tinh chất, có thể ép thành tấm lợp sinh thái tái sinh.'
  },
  {
    id: 'w5',
    name: 'Lá bàng khô sân trường',
    category: 'organic',
    categoryName: 'Rác Hữu Cơ',
    icon: '🍂',
    fact: 'Lá cây rụng là nguồn mùn tự nhiên tuyệt vời giúp giữ ẩm cho đất và giảm bốc hơi nước.'
  },
  {
    id: 'w6',
    name: 'Khẩu trang y tế dùng 1 lần',
    category: 'residual',
    categoryName: 'Rác Còn Lại / Vô Cơ',
    icon: '😷',
    fact: 'Khẩu trang y tế chứa vi sợi nhựa tổng hợp khó tái chế, cần gom vào thùng rác vô cơ xử lý riêng.'
  },
  {
    id: 'w7',
    name: 'Bóng đèn huỳnh quang hỏng',
    category: 'hazardous',
    categoryName: 'Rác Nguy Hại',
    icon: '💡',
    fact: 'Bóng đèn chứa một lượng hơi thủy ngân độc hại, tuyệt đối không đập vỡ mà gửi điểm thu gom rác nguy hại.'
  },
  {
    id: 'w8',
    name: 'Lon nước ngọt nhôm',
    category: 'recyclable',
    categoryName: 'Rác Tái Chế',
    icon: '🥤',
    fact: 'Tái chế 1 lon nhôm tiết kiệm đủ năng lượng để chạy TV trong 3 giờ liên tục!'
  },
  {
    id: 'w9',
    name: 'Hộp xốp đựng bánh bao',
    category: 'residual',
    categoryName: 'Rác Còn Lại / Vô Cơ',
    icon: '🥡',
    fact: 'Hộp xốp dính dầu mỡ không thể tái chế thông thường, hãy chuyển sang dùng hộp cơm cá nhân inox/bã mía.'
  },
  {
    id: 'w10',
    name: 'Giấy nháp & bìa carton',
    category: 'recyclable',
    categoryName: 'Rác Tái Chế',
    icon: '📦',
    fact: 'Cứ 1 tấn giấy phế liệu được tái chế sẽ cứu sống 17 cây xanh trưởng thành và tiết kiệm 30.000 lít nước.'
  },
  {
    id: 'w11',
    name: 'Lọ sơn móng tay / thuốc trừ sâu',
    category: 'hazardous',
    categoryName: 'Rác Nguy Hại',
    icon: '🧪',
    fact: 'Chứa hóa chất dung môi độc hại cần được thu gom để xử lý nhiệt độ cao chuyên dụng.'
  },
  {
    id: 'w12',
    name: 'Túi nilon rách',
    category: 'residual',
    categoryName: 'Rác Còn Lại / Vô Cơ',
    icon: '🛍️',
    fact: 'Việt Nam nằm trong top các nước thải nhiều túi nilon nhất. Ưu tiên dùng túi vải canvas FPT khi đi học!'
  },
  {
    id: 'w13',
    name: 'Bã cà phê & túi trà lọc',
    category: 'organic',
    categoryName: 'Rác Hữu Cơ',
    icon: '☕',
    fact: 'Bã cà phê có tính kháng khuẩn nhẹ và giàu nitơ, rải quanh gốc cây giúp đuổi kiến và làm xanh lá.'
  },
  {
    id: 'w14',
    name: 'Chuột máy tính / tai nghe hỏng',
    category: 'hazardous',
    categoryName: 'Rác Nguy Hại',
    icon: '🖱️',
    fact: 'Rác điện tử (E-waste) chứa kim loại nặng như chì và cadmi, cần đưa vào ngày hội tái chế công nghệ.'
  },
  {
    id: 'w15',
    name: 'Chai tương ớt thủy tinh',
    category: 'recyclable',
    categoryName: 'Rác Tái Chế',
    icon: '🍾',
    fact: 'Thủy tinh có thể tái chế vô hạn lần 100% mà không bị suy giảm chất lượng!'
  },
  {
    id: 'w16',
    name: 'Giấy vệ sinh đã sử dụng',
    category: 'residual',
    categoryName: 'Rác Còn Lại / Vô Cơ',
    icon: '🧻',
    fact: 'Giấy vệ sinh đã qua sử dụng không đủ tiêu chuẩn tái chế và phải chuyển đến bãi chôn lấp/xử lý tiêu chuẩn.'
  }
];

export const ENERGY_PATROL_ITEMS: EnergyPatrolItem[] = [
  {
    id: 'ep1',
    title: 'Vòi nước bồn rửa tay Lab',
    room: 'Phòng Thí Nghiệm Hóa Sinh',
    wastingStateDesc: 'Vòi nước bị rỉ nước liên tục 30 giọt/phút sau giờ thực hành.',
    fixedStateDesc: 'Đã khóa chặt van và kiểm tra gioăng cao su, không còn thất thoát nước.',
    category: 'water',
    isWasting: true,
    co2Save: 1.2,
    kwhSave: 0.5,
    icon: '🚰'
  },
  {
    id: 'ep2',
    title: 'Điều hòa lớp học bật 18°C & mở cửa sổ',
    room: 'Phòng Học Thông Minh 6A1',
    wastingStateDesc: 'Điều hòa đặt mức lạnh quá sâu 18°C trong khi cửa sổ vẫn mở toang.',
    fixedStateDesc: 'Đã đóng kín cửa sổ, chỉnh nhiệt độ chuẩn tiết kiệm năng lượng 26°C kết hợp quạt nhẹ.',
    category: 'aircon',
    isWasting: true,
    co2Save: 4.8,
    kwhSave: 6.2,
    icon: '❄️'
  },
  {
    id: 'ep3',
    title: 'Dàn đèn LED phòng Tin học khi trống',
    room: 'Phòng Lab Lập Trình FPT',
    wastingStateDesc: 'Toàn bộ 12 bóng đèn trần vẫn bật sáng trưng sau khi tan tiết.',
    fixedStateDesc: 'Đã tắt hệ thống chiếu sáng và mở rèm đón ánh sáng tự nhiên.',
    category: 'light',
    isWasting: true,
    co2Save: 2.1,
    kwhSave: 3.4,
    icon: '💡'
  },
  {
    id: 'ep4',
    title: 'Màn hình máy tính & sạc laptop cắm qua đêm',
    room: 'Thư viện Kỹ Thuật Số',
    wastingStateDesc: '20 máy tính để chế độ Sleep và cắm sạc dự phòng dù không có người dùng.',
    fixedStateDesc: 'Đã tắt nguồn hoàn toàn (Shut down) và ngắt công tắc ổ cắm tổng.',
    category: 'power',
    isWasting: true,
    co2Save: 3.5,
    kwhSave: 4.8,
    icon: '💻'
  },
  {
    id: 'ep5',
    title: 'Hệ thống quạt trần Nhà Đa Năng',
    room: 'Nhà Thi Đấu Thể Thao FPT',
    wastingStateDesc: 'Quạt trần công suất lớn quay tối đa khi không có lớp học thể dục.',
    fixedStateDesc: 'Đã ngắt aptomat khu vực nhà đa năng khi hết giờ tập luyện.',
    category: 'power',
    isWasting: true,
    co2Save: 3.0,
    kwhSave: 4.1,
    icon: '🌀'
  },
  {
    id: 'ep6',
    title: 'Máy in văn phòng bật chế độ chờ liên tục',
    room: 'Văn Phòng Đoàn Đội',
    wastingStateDesc: 'Máy in laser tỏa nhiệt và tiêu thụ điện ngầm suốt kỳ nghỉ cuối tuần.',
    fixedStateDesc: 'Đã kích hoạt chế độ Eco-Sleep và ngắt nguồn khi không dùng.',
    category: 'power',
    isWasting: true,
    co2Save: 1.8,
    kwhSave: 2.3,
    icon: '🖨️'
  }
];

export const GRADE_QUIZZES: Record<GradeLevel, QuizQuestion[]> = {
  6: [
    {
      id: 'q6_1',
      grade: 6,
      question: 'Khái niệm "Quy tắc 3R" trong bảo vệ môi trường bao gồm 3 từ khóa nào?',
      options: [
        'Reduce (Giảm thiểu) - Reuse (Tái sử dụng) - Recycle (Tái chế)',
        'Read - Remember - Repeat (Đọc - Nhớ - Lặp lại)',
        'Run - Recover - Relax (Chạy - Phục hồi - Nghỉ ngơi)',
        'Repair - Remove - Rebuild (Sửa - Xóa - Xây lại)'
      ],
      correctIndex: 0,
      explanation: '3R là nền tảng sống xanh: Giảm tiêu thụ đồ không cần thiết, tái sử dụng đồ cũ và tái chế rác thải.',
      funFact: 'Nếu mỗi học sinh THCS giảm 1 chai nước nhựa/ngày, một trường 1000 học sinh tiết kiệm được 365.000 chai nhựa mỗi năm!'
    },
    {
      id: 'q6_2',
      grade: 6,
      question: 'Khi ăn xong bữa trưa tại canteen FPT, vỏ chuối và xương cá nên bỏ vào thùng rác nào?',
      options: ['Thùng rác tái chế', 'Thùng rác hữu cơ (dễ phân hủy)', 'Thùng rác nguy hại', 'Thùng rác kim loại'],
      correctIndex: 1,
      explanation: 'Thức ăn thừa và vỏ trái cây là rác hữu cơ, có thể phân hủy sinh học thành phân bón.',
      funFact: 'Phân hữu cơ làm từ thức ăn thừa giúp đất tơi xốp và không gây thoái hóa đất như phân hóa học.'
    },
    {
      id: 'q6_3',
      grade: 6,
      question: 'Vật dụng nào sau đây mất nhiều thời gian phân hủy nhất trong môi trường tự nhiên?',
      options: ['Lá cây khô (2 tuần)', 'Túi nilon nhựa (hơn 400 - 500 năm)', 'Giấy tập học sinh (2-4 tháng)', 'Vỏ táo (2 tháng)'],
      correctIndex: 1,
      explanation: 'Nhựa tổng hợp có liên kết polymer nhân tạo cực kỳ bền vững, mất hàng trăm năm để rã thành vi nhựa độc hại.',
      funFact: 'Túi nilon đầu tiên được phát minh vào năm 1965, đến tận hôm nay chiếc túi đó vẫn chưa thể tự phân hủy hoàn toàn!'
    },
    {
      id: 'q6_4',
      grade: 6,
      question: 'Hành động nào giúp bạn là một "Chiến Binh Xanh Lớp 6" tiêu biểu tại trường?',
      options: [
        'Mang bình nước cá nhân đi học thay vì mua chai nhựa dùng 1 lần',
        'Vứt rác bừa bãi dưới hộc bàn',
        'Bật vòi nước chảy tràn khi rửa tay',
        'Xé giấy tập làm máy bay phi lung tung'
      ],
      correctIndex: 0,
      explanation: 'Dùng bình nước cá nhân là thói quen xanh đơn giản nhưng giảm thiểu rác thải nhựa cực kỳ hiệu quả.',
      funFact: 'Bình nước inox có thể tái sử dụng hơn 10.000 lần!'
    }
  ],
  7: [
    {
      id: 'q7_1',
      grade: 7,
      question: 'Hiện tượng "Phì dưỡng" (Eutrophication) tại các ao hồ sông ngòi thường do nguyên nhân nào?',
      options: [
        'Nước thải chứa quá nhiều hợp chất Nitơ (N) và Phốtpho (P) từ chất tẩy rửa và phân bón',
        'Nước quá lạnh làm cá đóng băng',
        'Có quá nhiều cây bàng trồng xung quanh bờ hồ',
        'Nước bị thiếu ánh sáng mặt trời hoàn toàn'
      ],
      correctIndex: 0,
      explanation: 'Nồng độ N và P cao kích thích tảo nở hoa bùng phát, hút sạch oxy hòa tan làm cá và thủy sinh chết ngạt.',
      funFact: 'Nước xà phòng sinh học từ bồ hòn là giải pháp thay thế tuyệt vời giúp chống ô nhiễm nguồn nước trường học.'
    },
    {
      id: 'q7_2',
      grade: 7,
      question: 'Hệ sinh thái rừng ngập mặn (như Cần Giờ, Cà Mau) có vai trò quan trọng gì đặc biệt?',
      options: [
        'Chắn sóng, bảo vệ bờ biển, hấp thụ lượng carbon khổng lồ (Carbon Xanh)',
        'Chỉ để nuôi muỗi và không có ích lợi',
        'Làm nước biển mặn hơn',
        'Ngăn cản tàu thuyền lưu thông'
      ],
      correctIndex: 0,
      explanation: 'Rừng ngập mặn lưu trữ carbon trong đất gấp 4-10 lần so với rừng nhiệt đới trên cạn!',
      funFact: 'Rễ cây đước đan xen như mạng lưới kiên cố chống sạt lở đê biển khi có bão lớn đổ bộ.'
    },
    {
      id: 'q7_3',
      grade: 7,
      question: 'Vi nhựa (Microplastics) là các hạt nhựa có kích thước như thế nào và tác hại ra sao?',
      options: [
        'Kích thước nhỏ hơn 5mm, xâm nhập chuỗi thức ăn từ sinh vật phù du đến con người',
        'Kích thước lớn hơn 1 mét',
        'Là loại nhựa bổ dưỡng cho cá',
        'Chỉ tồn tại trên sao Hỏa'
      ],
      correctIndex: 0,
      explanation: 'Vi nhựa sinh ra do rác nhựa vỡ vụn hoặc hạt tẩy da chết, tích tụ trong mô động vật biển và con người.',
      funFact: 'Các nhà khoa học phát hiện trung bình mỗi người nuốt phải lượng vi nhựa tương đương 1 chiếc thẻ ATM mỗi tuần!'
    },
    {
      id: 'q7_4',
      grade: 7,
      question: 'Để bảo vệ nguồn nước ngọt học đường, học sinh khối 7 nên thực hiện giải pháp nào?',
      options: [
        'Tắt vòi nước khi đang xoa xà phòng và báo ngay cho thầy cô khi phát hiện vòi rò rỉ',
        'Để vòi chảy tự do vì tiền nước trường trả',
        'Đổ phẩm màu thí nghiệm trực tiếp vào cống thoát nước mưa',
        'Rửa tay thật lâu dưới vòi xả cực đại'
      ],
      correctIndex: 0,
      explanation: 'Tiết kiệm từng giọt nước và bảo vệ hệ thống thoát nước là trách nhiệm của công dân số tương lai.',
      funFact: 'Khóa vòi khi đánh răng/rửa tay tiết kiệm được hơn 15 lít nước mỗi lần!'
    }
  ],
  8: [
    {
      id: 'q8_1',
      grade: 8,
      question: 'Khí nhà kính (GHG) nào chiếm tỷ trọng lớn nhất do các hoạt động đốt nhiên liệu hóa thạch của con người?',
      options: ['Carbon Dioxide (CO2)', 'Oxy (O2)', 'Nitơ (N2)', 'Argon (Ar)'],
      correctIndex: 0,
      explanation: 'CO2 là khí nhà kính chính gây ra sự giữ nhiệt trong khí quyển, dẫn đến hiện tượng ấm lên toàn cầu.',
      funFact: 'Nồng độ CO2 trong khí quyển hiện đã vượt mốc 420 ppm - cao nhất trong lịch sử 2 triệu năm qua.'
    },
    {
      id: 'q8_2',
      grade: 8,
      question: 'Nguồn năng lượng tái tạo nào sau đây tận dụng quang năng để sinh ra dòng điện trực tiếp qua tấm pin?',
      options: ['Năng lượng mặt trời (Solar Power)', 'Nhiệt điện than', 'Dầu mỏ diesel', 'Khí đốt tự nhiên'],
      correctIndex: 0,
      explanation: 'Pin quang điện (PV) chuyển đổi trực tiếp ánh sáng mặt trời thành dòng điện một chiều thông qua hiệu ứng quang điện.',
      funFact: 'Khuôn viên các trường FPT đang lắp đặt pin mặt trời trên mái giúp tự chủ năng lượng xanh hàng triệu kWh mỗi năm.'
    },
    {
      id: 'q8_3',
      grade: 8,
      question: 'Chỉ số "Hiệu suất Năng lượng" của máy điều hòa nhiệt độ Inverter mang lại lợi ích gì?',
      options: [
        'Tiết kiệm 30-50% điện năng tiêu thụ và duy trì nhiệt độ phòng ổn định êm ái',
        'Làm mát siêu nhanh nhưng tốn điện gấp 5 lần',
        'Không cần cắm điện vẫn chạy',
        'Chỉ dùng để trang trí'
      ],
      correctIndex: 0,
      explanation: 'Công nghệ biến tần Inverter điều chỉnh tốc độ vòng quay máy nén linh hoạt, giảm hao phí bật/tắt liên tục.',
      funFact: 'Chỉnh nhiệt độ điều hòa từ 22°C lên 26°C có thể giảm tới 25% hóa đơn tiền điện lớp học!'
    },
    {
      id: 'q8_4',
      grade: 8,
      question: 'Rác thải điện tử (E-waste) như pin máy tính, điện thoại hỏng chứa các kim loại nguy hại nào?',
      options: ['Chì (Pb), Thủy ngân (Hg), Cadmi (Cd)', 'Chỉ chứa sắt và đường cát', 'Chứa vitamin C', 'Chỉ có muối ăn'],
      correctIndex: 0,
      explanation: 'Nếu chôn lấp bừa bãi, các kim loại nặng này sẽ ngấm vào mạch nước ngầm và gây ngộ độc thần kinh.',
      funFact: 'Thu gom 1 triệu điện thoại cũ có thể tái chế thu hồi được 24 kg vàng và 350 kg bạc!'
    }
  ],
  9: [
    {
      id: 'q9_1',
      grade: 9,
      question: 'Cam kết "Net Zero 2050" của Việt Nam tại Hội nghị COP26 có ý nghĩa trọng tâm là gì?',
      options: [
        'Đưa mức phát thải ròng khí nhà kính về bằng 0 vào năm 2050',
        'Không sử dụng bất kỳ đồ điện tử nào nữa',
        'Đưa GDP về 0',
        'Dừng mọi hoạt động sản xuất công nghiệp ngay lập tức'
      ],
      correctIndex: 0,
      explanation: 'Net Zero nghĩa là lượng khí nhà kính phát thải tương đương với lượng được hấp thụ (qua rừng, công nghệ thu giữ carbon).',
      funFact: 'Học sinh thế hệ Gen Z THCS chính là lực lượng tiên phong dẫn dắt nền kinh tế xanh tương lai của đất nước!'
    },
    {
      id: 'q9_2',
      grade: 9,
      question: '"Dấu chân Carbon" (Carbon Footprint) của một cá nhân là gì?',
      options: [
        'Tổng lượng khí nhà kính (quy đổi CO2e) sinh ra từ mọi hoạt động sống, ăn uống, di chuyển, mua sắm của người đó',
        'Vết chân in trên nền đất cát khi đi bộ',
        'Trọng lượng cơ thể đo bằng kilogram',
        'Số lượng giày dép sở hữu'
      ],
      correctIndex: 0,
      explanation: 'Mỗi hành vi như đi xe buýt điện, tắt đèn, ăn nhiều rau xanh đều trực tiếp cắt giảm dấu chân carbon cá nhân.',
      funFact: 'Đi xe đạp hoặc đi bộ đến trường 2km mỗi ngày giúp giảm hơn 150kg CO2/năm so với đi xe máy xăng.'
    },
    {
      id: 'q9_3',
      grade: 9,
      question: 'Mô hình "Kinh Tế Tuần Hoàn" (Circular Economy) khác biệt với "Kinh Tế Tuyến Tính" (Linear) ở điểm nào?',
      options: [
        'Thiết kế sản phẩm để tái sử dụng, sửa chữa, tái sinh tài nguyên, loại bỏ khái niệm rác thải',
        'Khai thác -> Sản xuất -> Sử dụng -> Vứt bỏ ra bãi rác',
        'Chỉ dùng tiền giấy để giao dịch',
        'Không phát triển công nghệ mới'
      ],
      correctIndex: 0,
      explanation: 'Kinh tế tuần hoàn biến phế phẩm của ngành này thành nguyên liệu đầu vào giá trị của ngành khác.',
      funFact: 'Tập đoàn FPT đang ứng dụng AI và IoT để tối ưu hóa quản lý năng lượng và chuỗi cung ứng xanh tuần hoàn.'
    },
    {
      id: 'q9_4',
      grade: 9,
      question: 'Học sinh lớp 9 THCS FPT có thể ứng dụng công nghệ STEM/AI nào để giải quyết vấn đề môi trường học đường?',
      options: [
        'Dùng AI Computer Vision nhận diện tự động rác thải và lập trình thùng rác thông minh IoT',
        'Chơi game suốt ngày không quan tâm môi trường',
        'Tắt máy tính vứt đi mua mới',
        'Xả rác tự động bằng robot'
      ],
      correctIndex: 0,
      explanation: 'Kết hợp mô hình AI và vi điều khiển Arduino/ESP32 giúp học sinh sáng tạo các trạm phân loại rác thông minh.',
      funFact: 'Nhiều dự án STEM môi trường của học sinh FPT School đã đạt giải cao tại các cuộc thi khoa học quốc tế!'
    }
  ]
};

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: 'lb1',
    name: 'Nguyễn Hoàng Long',
    className: '8A1',
    grade: 8,
    gender: 'male',
    points: 1250,
    co2Saved: 18.5,
    trees: 5,
    avatar: '👨‍🎓'
  },
  {
    id: 'lb2',
    name: 'Trần Mai Linh',
    className: '7FPT',
    grade: 7,
    gender: 'female',
    points: 1180,
    co2Saved: 16.2,
    trees: 4,
    avatar: '👩‍🎓'
  },
  {
    id: 'lb3',
    name: 'Lê Minh Quân',
    className: '9K2',
    grade: 9,
    gender: 'male',
    points: 1120,
    co2Saved: 15.0,
    trees: 4,
    avatar: '🧑‍💻'
  },
  {
    id: 'lb4',
    name: 'Phạm Quỳnh Anh',
    className: '6A2',
    grade: 6,
    gender: 'female',
    points: 980,
    co2Saved: 12.8,
    trees: 3,
    avatar: '👧'
  },
  {
    id: 'lb5',
    name: 'Đặng Tuấn Kiệt',
    className: '8A2',
    grade: 8,
    gender: 'male',
    points: 940,
    co2Saved: 11.4,
    trees: 3,
    avatar: '👦'
  },
  {
    id: 'lb6',
    name: 'Vũ Thùy Dương',
    className: '9K1',
    grade: 9,
    gender: 'female',
    points: 910,
    co2Saved: 10.9,
    trees: 3,
    avatar: '🧕'
  },
  {
    id: 'lb7',
    name: 'Bùi Hải Nam',
    className: '6A1',
    grade: 6,
    gender: 'male',
    points: 870,
    co2Saved: 9.6,
    trees: 2,
    avatar: '🧒'
  },
  {
    id: 'lb8',
    name: 'Ngô Bảo Trâm',
    className: '7A3',
    grade: 7,
    gender: 'female',
    points: 830,
    co2Saved: 9.1,
    trees: 2,
    avatar: '👩‍🦰'
  }
];

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'p1',
    title: 'Prompt Chuẩn Trường TH, THCS & THPT FPT Hậu Giang: WebApp Game Môi Trường (Khối, Lớp, Giới tính, Linh vật Kiến Sáng)',
    category: 'FPT Prompt',
    targetAudience: 'Giáo viên & Học sinh THCS / Nhà phát triển AI Studio',
    description: 'Prompt ngắn gọn, đúng chất FPT (thực học thực nghiệp, tương tác game hóa, linh vật Kiến Sáng FPT, phân loại theo khối lớp & giới tính).',
    promptText: `Hãy xây dựng một WebApp Game tương tác giáo dục Môi Trường Xanh cho học sinh THCS (Khối 6-9) theo phong cách FPT Education:
1. Hồ sơ học sinh & Linh vật: Nhập Tên, chọn Khối lớp (6, 7, 8, 9), Lớp học (ví dụ: 6A1, 7FPT), Giới tính (Nam/Nữ) và chọn Linh vật Kiến Sáng FPT (🐜💡) đồng hành.
2. 3 Mini-game tương tác thực chiến:
   - Thần tốc phân loại rác (Hữu cơ / Tái chế / Nguy hại / Vô cơ) tính điểm & combo.
   - Biệt đội tuần tra năng lượng lớp học (Săn lỗi lãng phí điện, rò rỉ nước, điều hòa).
   - Đấu trí Xanh - Green Quiz phân tầng kiến thức chuẩn khối 6 đến khối 9 (3R, Vi nhựa, Năng lượng sạch, Net Zero 2050).
3. Vườn Cây Xanh ảo: Dùng điểm Eco-XP tích lũy để trồng và chăm sóc cây xanh của lớp.
4. Bảng xếp hạng FPT Eco Cup: Vinh danh theo cá nhân, theo lớp và theo khối lớp; thống kê tỷ lệ giới tính tích cực.
Giao diện hiện đại, tươi sáng (tone Xanh Lá & Cam FPT), hiệu ứng âm thanh sống động, tối ưu trên máy tính và máy tính bảng học đường.`
  },
  {
    id: 'p2',
    title: 'Prompt Mini-game Phân Loại Rác Thông Minh (AI Smart Sorter)',
    category: 'Mini Game Prompt',
    targetAudience: 'Học sinh Khối 6-7 THCS',
    description: 'Tập trung rèn luyện kỹ năng phân loại rác thải tại nguồn và tái chế.',
    promptText: `Tạo một trò chơi Arcade phân loại rác nhanh cho học sinh THCS:
- Người chơi kéo/thả các vật phẩm rác rơi ngẫu nhiên (vỏ hộp sữa, pin cũ, thức ăn thừa, chai nhựa) vào 4 thùng: Hữu cơ, Tái chế, Nguy hại, Vô cơ.
- Đếm ngược 60 giây, nhân điểm khi giữ chuỗi Combo đúng.
- Kèm giải thích khoa học nhanh tại sao vật phẩm đó thuộc nhóm rác này và mẹo tái chế tại trường học.`
  },
  {
    id: 'p3',
    title: 'Prompt Trạm Năng Lượng & Net-Zero FPT THCS',
    category: 'STEM & Climate Action',
    targetAudience: 'Học sinh Khối 8-9 THCS',
    description: 'Giúp học sinh khối 8-9 hiểu về dấu chân carbon và tính toán năng lượng tiết kiệm.',
    promptText: `Thiết kế ứng dụng tương tác "Hành Trình Net-Zero Lớp Học FPT":
- Mô phỏng phòng học thông minh: Học sinh tìm và khắc phục các thiết bị gây lãng phí năng lượng (đèn sáng khi phòng trống, điều hòa để 18 độ C mở cửa sổ, vòi nước rỉ).
- Tự động quy đổi số kWh điện và lít nước tiết kiệm được sang số kg khí CO2 giảm phát thải và số cây xanh tương đương.`
  }
];

export interface TreeSpec {
  id: string;
  name: string;
  costPoints: number;
  co2AbsorbYearKg: number;
  stageMax: number;
  iconStages: string[];
  description: string;
}

export const TREE_SPECIES: TreeSpec[] = [
  {
    id: 't1',
    name: 'Cây Bàng Sân Trường',
    costPoints: 200,
    co2AbsorbYearKg: 22,
    stageMax: 4,
    iconStages: ['🌱', '🌿', '🪴', '🌳'],
    description: 'Cây bàng tán rộng che bóng mát cho sân trường FPT, hấp thụ bụi mịn và lọc không khí.'
  },
  {
    id: 't2',
    name: 'Cây Sao Đen Tự Hào',
    costPoints: 350,
    co2AbsorbYearKg: 35,
    stageMax: 4,
    iconStages: ['🌱', '🌿', '🌲', '🌴'],
    description: 'Cây thân gỗ vững chắc biểu tượng của sức trẻ FPT, khả năng lưu giữ carbon bền vững cao.'
  },
  {
    id: 't3',
    name: 'Vườn Rau Thủy Canh STEM',
    costPoints: 150,
    co2AbsorbYearKg: 10,
    stageMax: 3,
    iconStages: ['🌱', '🥬', '🥗'],
    description: 'Mô hình nông nghiệp xanh tuần hoàn không dùng hóa chất, cung cấp rau sạch cho bếp ăn học đường.'
  },
  {
    id: 't4',
    name: 'Cây Hoa Phượng Vĩ Xanh',
    costPoints: 300,
    co2AbsorbYearKg: 28,
    stageMax: 4,
    iconStages: ['🌱', '🌿', '🪴', '🌺'],
    description: 'Loài hoa gắn liền với tuổi học trò THCS, tạo cảnh quan sinh thái và thu hút ong bướm thụ phấn.'
  }
];
