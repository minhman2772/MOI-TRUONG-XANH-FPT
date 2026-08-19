import React, { useState, useMemo } from 'react';
import { StudentProfile, GradeLevel } from '../types';
import { sounds } from '../utils/audio';
import { 
  BookOpen, 
  Search, 
  Sparkles, 
  Trash2, 
  Zap, 
  Globe, 
  Leaf, 
  Lightbulb, 
  CheckCircle2, 
  Layers, 
  HelpCircle, 
  ChevronRight, 
  ChevronDown, 
  Flame, 
  Recycle, 
  Droplets, 
  Sun, 
  TreePine, 
  ShieldCheck, 
  FileText, 
  ArrowRight,
  Bookmark,
  Share2,
  Copy,
  Check
} from 'lucide-react';

interface EnvironmentalKnowledgeProps {
  profile: StudentProfile;
}

type CategoryType = 'all' | 'waste' | 'energy' | 'climate' | 'school' | 'stem';

interface KnowledgeArticle {
  id: string;
  category: 'waste' | 'energy' | 'climate' | 'school' | 'stem';
  title: string;
  subtitle: string;
  icon: string;
  gradeTarget: string;
  readingTimeMin: number;
  highlightFact: string;
  summary: string;
  keyPoints: string[];
  practicalTips: string[];
  curiousQuestion: {
    q: string;
    a: string;
  };
}

const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'k1',
    category: 'waste',
    title: 'Quy Chuẩn Phân Loại Rác 4 Nhóm Tại Trường Học',
    subtitle: 'Nền tảng phân loại rác tại nguồn theo Luật Bảo vệ Môi trường',
    icon: '🗑️',
    gradeTarget: 'Khối 6, 7, 8, 9 & THPT',
    readingTimeMin: 3,
    highlightFact: 'Hơn 60% rác sinh hoạt học đường có thể tái chế hoặc ủ phân vi sinh nếu được phân loại đúng ngay tại lớp học.',
    summary: 'Phân loại rác tại nguồn là hành động đơn giản nhưng có tác động sâu rộng nhất đến chuỗi tuần hoàn tài nguyên sinh thái.',
    keyPoints: [
      '1. Rác Hữu Cơ (Thùng Xanh Lá): Vỏ trái cây, cơm thừa, bánh mì, lá bàng khô, bã trà - có thể ủ thành phân hữu cơ sinh học.',
      '2. Rác Tái Chế (Thùng Trắng/Cam): Vỏ chai nhựa PET, lon nước nhôm, giấy báo, sách vở cũ, vỏ hộp sữa giấy sạch.',
      '3. Rác Nguy Hại (Thùng Đỏ/Đen): Pin tiểu cũ, bóng đèn huỳnh quang, lọ hóa chất thí nghiệm, khẩu trang y tế đã dùng.',
      '4. Rác Còn Lại / Vô Cơ (Thùng Vàng/Xám): Túi nilon dơ, hộp xốp dính dầu mỡ, đồ sứ vỡ, tã lót.'
    ],
    practicalTips: [
      'Quy tắc 3 bước tái chế: Làm sạch (Tráng nước) ➔ Làm khô (Dốc ráo) ➔ Ép dẹp (Tiết kiệm diện tích thùng chứa).',
      'Không bao giờ vứt pin cũ chung với rác thông thường - hãy gom vào hộp thu gom pin chuyên dụng ở sảnh trường.'
    ],
    curiousQuestion: {
      q: 'Tại sao vỏ hộp sữa giấy lại thuộc nhóm rác tái chế chứ không phải rác thông thường?',
      a: 'Vỏ hộp sữa được cấu tạo từ 75% bột giấy nguyên chất, 21% nhựa Polyethylene và 4% nhôm siêu mỏng. Các nhà máy có thể tách bột giấy làm bìa carton và ép màng nhôm-nhựa thành tấm lợp nhà sinh thái!'
    }
  },
  {
    id: 'k2',
    category: 'energy',
    title: 'Tiết Kiệm Điện Nước Lớp Học & Năng Lượng Tái Tạo',
    subtitle: 'Bảo vệ nguồn tài nguyên quý giá và giảm phát thải khí nhà kính',
    icon: '⚡',
    gradeTarget: 'Khối 7, 8, 9 & THPT',
    readingTimeMin: 4,
    highlightFact: 'Mỗi 1 kWh điện lưới tiết kiệm được tương đương với việc cắt giảm khoảng 0.72 kg khí CO2 thải vào bầu khí quyển.',
    summary: 'Trường học là nơi tiêu thụ năng lượng lớn cho chiếu sáng, quạt mát, máy chiếu và điều hòa. Tối ưu hóa cách sử dụng giúp trường học trở thành không gian Net-Zero.',
    keyPoints: [
      'Quy tắc điều hòa chuẩn Eco: Đặt nhiệt độ ở mức 26°C - 28°C kết hợp bật quạt trần thoang thoảng giúp tiết kiệm 15% điện năng và tốt cho hô hấp.',
      'Triệt tiêu dòng điện ma (Vampire Power): Thiết bị ở chế độ chờ (Standby) như máy chiếu, sạc laptop vẫn ngốn 5-10% điện năng.',
      'Tận dụng ánh sáng tự nhiên: Mở rèm cửa và cửa sổ vào các tiết học buổi sáng để đón ánh sáng dịu và gió trời trong lành.',
      'Bảo vệ giọt nước sạch: Một vòi nước rỉ nhỏ giọt có thể làm lãng phí từ 30 đến 100 lít nước mỗi ngày.'
    ],
    practicalTips: [
      'Phân công Đội viên Tuần tra Năng lượng lớp kiểm tra công tắc đèn, quạt, điều hòa trước khi ra sân chào cờ hoặc ra về.',
      'Đóng kín cửa khi đang bật máy lạnh để tránh thất thoát nhiệt.'
    ],
    curiousQuestion: {
      q: 'Tại sao bật điều hòa ở 18°C không làm phòng mát nhanh hơn bật ở 26°C?',
      a: 'Máy điều hòa luôn phả ra luồng khí lạnh với công suất định mức cố định. Cài đặt 18°C chỉ khiến máy nén phải chạy liên tục không ngắt, tốn gấp đôi tiền điện và dễ gây sốc nhiệt khi bước ra ngoài sân trường!'
    }
  },
  {
    id: 'k3',
    category: 'climate',
    title: 'Hành Trình Net-Zero 2050 & Cam Kết Khí Hậu Việt Nam',
    subtitle: 'Tìm hiểu về biến đổi khí hậu, hiệu ứng nhà kính và dấu chân carbon',
    icon: '🌍',
    gradeTarget: 'Khối 8, 9 & THPT',
    readingTimeMin: 4,
    highlightFact: 'Việt Nam đã cam kết đạt mức Phát thải ròng bằng 0 (Net-Zero) vào năm 2050 tại Hội nghị Thượng đỉnh Khí hậu COP26.',
    summary: 'Net-Zero không có nghĩa là không phát thải hoàn toàn, mà là mọi lượng khí nhà kính sinh ra đều được hấp thụ và cân bằng hoàn toàn bởi rừng cây và công nghệ thu hồi carbon.',
    keyPoints: [
      'Hiệu ứng nhà kính là gì?: Lớp khí CO2, Methane (CH4), N2O bao quanh Trái Đất như một tấm chăn giữ nhiệt, khi nồng độ quá cao sẽ gây nóng lên toàn cầu.',
      'Dấu chân Carbon (Carbon Footprint): Tổng lượng khí nhà kính phát sinh từ các hoạt động thường ngày của mỗi cá nhân (đi lại, ăn uống, tiêu thụ điện, mua sắm).',
      'Hậu quả cực đoan: Băng tan ở hai cực, nước biển dâng đe dọa vùng Đồng bằng Sông Cửu Long, thời tiết nắng nóng kỷ lục và bão lũ thất thường.'
    ],
    practicalTips: [
      'Ưu tiên đi bộ, đi xe đạp hoặc xe buýt học đường để giảm dấu chân carbon di chuyển.',
      'Ăn trọn vẹn suất cơm, không bỏ thừa đồ ăn vì rác thực phẩm phân hủy tại bãi chôn lấp tạo ra lượng lớn khí Methane độc hại.'
    ],
    curiousQuestion: {
      q: 'Học sinh THCS và THPT có thể làm gì thiết thực nhất để góp phần vào mục tiêu Net-Zero?',
      a: 'Học sinh có thể: (1) Giảm tiêu thụ đồ nhựa dùng một lần, (2) Trồng và chăm sóc thêm cây xanh quanh trường, (3) Tuyên truyền lối sống tiết kiệm năng lượng cho gia đình và bạn bè.'
    }
  },
  {
    id: 'k4',
    category: 'school',
    title: 'Lối Sống Không Rác Thải (Zero Waste) Tại FPT Hậu Giang',
    subtitle: 'Xây dựng thói quen xanh văn minh và thanh lịch cho học sinh',
    icon: '🍃',
    gradeTarget: 'Khối 6, 7, 8, 9 & THPT',
    readingTimeMin: 3,
    highlightFact: 'Một chiếc bình nước cá nhân dùng 3 năm có thể thay thế hơn 1.000 chai nhựa dùng 1 lần thải ra môi trường.',
    summary: 'Mô hình trường học xanh hướng tới việc giảm thiểu tối đa rác thải chôn lấp thông qua nguyên tắc 5R: Refuse - Reduce - Reuse - Repurpose - Recycle.',
    keyPoints: [
      '1. Refuse (Từ chối): Nói không với ống hút nhựa, túi nilon mỏng khi mua đồ ăn sáng hay nước uống ở căn tin.',
      '2. Reduce (Tiết giảm): Chỉ mua những vật dụng học tập thực sự cần thiết, dùng hết hai mặt giấy tập.',
      '3. Reuse (Tái sử dụng): Sử dụng bình nước giữ nhiệt cá nhân, hộp cơm dùng nhiều lần, túi vải canvas.',
      '4. Repurpose (Tái chế công năng): Biến chai nhựa thành chậu trồng cây mini, hộp bánh thành khay đựng bút thước.',
      '5. Recycle (Tái chế): Phân loại chuẩn xác để chuyển đến nhà máy tái chế.'
    ],
    practicalTips: [
      'Luôn mang theo bộ thìa đũa và bình nước cá nhân khi đến trường.',
      'Tham gia ngày hội đổi rác tái chế lấy sen đá hoặc tập vở xanh do Đoàn - Đội trường tổ chức.'
    ],
    curiousQuestion: {
      q: 'Vi nhựa (Microplastics) là gì và chúng xâm nhập vào cơ thể chúng ta như thế nào?',
      a: 'Vi nhựa là các mảnh nhựa có kích thước nhỏ hơn 5mm sinh ra do rác nhựa vỡ vụn. Chúng trôi ra sông biển, tích tụ trong cá tôm, nguồn nước ngầm và cuối cùng đi vào cơ thể người qua chuỗi thức ăn!'
    }
  },
  {
    id: 'k5',
    category: 'stem',
    title: 'Sáng Kiến STEM Xanh: Dự Án Nông Nghiệp & Phân Vi Sinh',
    subtitle: 'Ứng dụng khoa học kỹ thuật giải quyết bài toán môi trường thực tiễn',
    icon: '🔬',
    gradeTarget: 'Khối 7, 8, 9 & THPT',
    readingTimeMin: 5,
    highlightFact: 'Ủ phân hữu cơ bằng chế phẩm vi sinh bản địa (IMO/EM) giúp xử lý 100% rác hữu cơ nhà bếp mà không gây mùi hôi.',
    summary: 'Học sinh FPT Hậu Giang phát huy tinh thần Thực học - Thực nghiệp thông qua các dự án STEM môi trường gắn liền với đời sống.',
    keyPoints: [
      'Mô hình Thủy canh hồi lưu (Hydroponics): Trồng rau không cần đất, tiết kiệm 90% lượng nước tưới và không sử dụng thuốc trừ sâu hóa học.',
      'Ủ phân vi sinh Compost tại trường: Tận dụng lá bàng rụng và thức ăn thừa từ căn tin để tạo ra mùn hữu cơ bón cho vườn hoa trường học.',
      'Pin điện sinh học từ củ quả: Khám phá phản ứng điện hóa tạo dòng điện thắp sáng đèn LED từ quả chanh và thanh đồng/kẽm.',
      'Hệ thống tưới cây tự động IoT: Lập trình vi điều khiển Arduino đo độ ẩm đất và tự động kích hoạt máy bơm tưới cây khi đất khô.'
    ],
    practicalTips: [
      'Lập nhóm 3-4 bạn học sinh cùng thực hiện một góc tiểu cảnh vườn rau STEM mini trong khuôn viên lớp.',
      'Ghi nhật ký quan sát sự phát triển của cây và lượng rác hữu cơ đã được chuyển hóa thành công.'
    ],
    curiousQuestion: {
      q: 'Tại sao phân bón hữu cơ ủ từ rác nhà bếp lại tốt hơn phân bón hóa học thông thường?',
      a: 'Phân hữu cơ cung cấp đầy đủ hệ vi sinh vật có ích giúp cải tạo độ tơi xốp của đất lâu dài, giữ ẩm tốt và không làm chua đất hay ô nhiễm mạch nước ngầm như lạm dụng phân hóa học tổng hợp.'
    }
  }
];

const FLASHCARDS = [
  {
    number: '450+ Năm',
    label: 'Thời gian phân hủy chai nhựa PET',
    desc: 'Chai nhựa vứt bừa bãi tồn tại hàng thế kỷ và rã thành hàng triệu hạt vi nhựa độc hại.',
    icon: '🧴',
    color: 'from-amber-500 to-orange-600'
  },
  {
    number: '500 Lít Nước',
    label: 'Ô nhiễm bởi 1 viên pin cũ',
    desc: 'Kim loại nặng (Chì, Thủy ngân, Cadmium) trong 1 viên pin có thể đầu độc 500L nước ngầm suốt 50 năm.',
    icon: '🔋',
    color: 'from-rose-500 to-red-600'
  },
  {
    number: '17 Cây Gỗ Lớn',
    label: 'Cứu sống từ 1 tấn giấy tái chế',
    desc: 'Tái chế 1 tấn giấy cũ giúp tiết kiệm 26.000 lít nước và 4.000 kWh điện năng.',
    icon: '📄',
    color: 'from-lime-500 to-emerald-600'
  },
  {
    number: '26°C - 28°C',
    label: 'Nhiệt độ điều hòa tối ưu',
    desc: 'Mỗi 1°C tăng lên trên điều hòa giúp tiết kiệm từ 7% đến 10% điện năng tiêu thụ.',
    icon: '❄️',
    color: 'from-sky-500 to-blue-600'
  },
  {
    number: '22 kg CO2/Năm',
    label: 'Khả năng hấp thụ của 1 cây xanh',
    desc: 'Một cây bàng hoặc cây sao đen trưởng thành hấp thụ trung bình 22kg khí nhà kính mỗi năm.',
    icon: '🌳',
    color: 'from-emerald-500 to-teal-700'
  },
  {
    number: 'Năm 2050',
    label: 'Mục tiêu Net-Zero Việt Nam',
    desc: 'Cam kết quốc gia hướng tới nền kinh tế tuần hoàn và phát thải ròng bằng 0.',
    icon: '🇻🇳',
    color: 'from-orange-500 to-amber-600'
  }
];

export const EnvironmentalKnowledge: React.FC<EnvironmentalKnowledgeProps> = ({ profile }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>('k1');
  const [activeFlashcard, setActiveFlashcard] = useState<number>(0);
  const [copiedTipId, setCopiedTipId] = useState<string | null>(null);

  // Quick Self-Check Mini Quiz state
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);

  const filteredArticles = useMemo(() => {
    return KNOWLEDGE_ARTICLES.filter((article) => {
      const matchCategory = selectedCategory === 'all' || article.category === selectedCategory;
      const matchSearch = 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.keyPoints.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopySummary = (article: KnowledgeArticle) => {
    const textToCopy = `🌿 [Cẩm Nang Sống Xanh FPT Hậu Giang] ${article.title}\n\n📌 Tóm tắt: ${article.summary}\n\n💡 Điểm cốt lõi:\n${article.keyPoints.join('\n')}\n\n✨ Mẹo thực hành:\n${article.practicalTips.join('\n')}\n\nTrường TH, THCS & THPT FPT Hậu Giang`;
    navigator.clipboard.writeText(textToCopy);
    sounds.playClick();
    setCopiedTipId(article.id);
    setTimeout(() => setCopiedTipId(null), 2500);
  };

  const handleToggleExpand = (id: string) => {
    sounds.playClick();
    setExpandedArticleId(prev => prev === id ? null : id);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn">
      {/* Top Banner with Banana Leaf Green + FPT Orange Accents */}
      <div className="bg-gradient-to-br from-lime-600 via-emerald-700 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border-2 border-lime-400/40">
        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="inline-flex items-center space-x-1.5 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border border-white/30">
              <BookOpen className="w-3.5 h-3.5 text-lime-200" />
              <span>Thư Mục Kiến Thức Môi Trường Xanh</span>
            </div>
            <div className="inline-flex items-center space-x-1.5 bg-orange-500/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-white border border-orange-300/40 shadow-xs">
              <Flame className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
              <span>FPT Edu Hậu Giang</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
            Cẩm Nang Sinh Thái &amp; Khoa Học Môi Trường 📚
          </h1>
          <p className="text-xs sm:text-sm text-lime-50 mt-2.5 leading-relaxed font-medium">
            Tra cứu quy chuẩn phân loại rác thải tại nguồn, mẹo tuần tra năng lượng phòng học, lộ trình Net-Zero 2050 và các dự án STEM Xanh thực chiến dành cho học sinh <strong className="text-orange-300 font-extrabold">Trường TH, THCS &amp; THPT FPT Hậu Giang</strong>.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="px-3.5 py-1.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-lime-300" />
              <span>Chuẩn Luật BVMT 2020</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold flex items-center space-x-2">
              <Leaf className="w-4 h-4 text-lime-300" />
              <span>Dành cho Khối 6, 7, 8, 9 &amp; THPT</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-orange-500/30 border border-orange-400/40 text-orange-200 text-xs font-bold flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-orange-300" />
              <span>5 Chuyên Đề Thực Chiến</span>
            </div>
          </div>
        </div>

        {/* Decorative Glow */}
        <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-lime-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -top-12 w-48 h-48 bg-orange-400/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Interactive Fact Flashcards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-orange-500" />
            <h2 className="text-base sm:text-lg font-black text-slate-800">
              Con Số Môi Trường Đáng Nhớ 💡
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-bold hidden sm:inline">
            Chạm vào thẻ để ghi nhớ dữ liệu quan trọng
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {FLASHCARDS.map((card, idx) => (
            <div
              key={idx}
              onClick={() => { sounds.playClick(); setActiveFlashcard(idx); }}
              className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer text-left flex flex-col justify-between ${
                activeFlashcard === idx
                  ? 'border-orange-500 bg-orange-50/70 shadow-md ring-2 ring-orange-200 scale-102'
                  : 'border-slate-200/80 bg-white hover:border-lime-400 hover:bg-lime-50/40'
              }`}
            >
              <div>
                <span className="text-2xl block mb-1.5">{card.icon}</span>
                <span className="text-sm sm:text-base font-black text-slate-900 leading-tight block">
                  {card.number}
                </span>
                <h4 className="text-[11px] font-bold text-slate-600 mt-1 line-clamp-2">
                  {card.label}
                </h4>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 font-medium line-clamp-2 border-t border-slate-100 pt-1.5">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-lime-200/80 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm kiến thức: phân loại rác, Net-Zero, điều hòa, pin cũ, STEM..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-200 text-xs sm:text-sm font-semibold text-slate-800 outline-hidden transition-all placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600"
              >
                Xóa
              </button>
            )}
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-600 self-end md:self-auto shrink-0 bg-lime-50 px-3.5 py-2 rounded-2xl border border-lime-200">
            <BookOpen className="w-3.5 h-3.5 text-lime-700" />
            <span>Hiển thị {filteredArticles.length} / {KNOWLEDGE_ARTICLES.length} chuyên đề</span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => { sounds.playClick(); setSelectedCategory('all'); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 flex items-center space-x-1.5 ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-lime-100 hover:text-lime-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Tất Cả</span>
          </button>

          <button
            onClick={() => { sounds.playClick(); setSelectedCategory('waste'); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 flex items-center space-x-1.5 ${
              selectedCategory === 'waste'
                ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-lime-100 hover:text-lime-800'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Phân Loại Rác (4 Nhóm)</span>
          </button>

          <button
            onClick={() => { sounds.playClick(); setSelectedCategory('energy'); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 flex items-center space-x-1.5 ${
              selectedCategory === 'energy'
                ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-lime-100 hover:text-lime-800'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Năng Lượng &amp; Nước Sạch</span>
          </button>

          <button
            onClick={() => { sounds.playClick(); setSelectedCategory('climate'); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 flex items-center space-x-1.5 ${
              selectedCategory === 'climate'
                ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-lime-100 hover:text-lime-800'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-teal-600" />
            <span>Net-Zero 2050 &amp; Khí Hậu</span>
          </button>

          <button
            onClick={() => { sounds.playClick(); setSelectedCategory('school'); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 flex items-center space-x-1.5 ${
              selectedCategory === 'school'
                ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-lime-100 hover:text-lime-800'
            }`}
          >
            <Leaf className="w-3.5 h-3.5 text-lime-600" />
            <span>Sống Xanh Học Đường (5R)</span>
          </button>

          <button
            onClick={() => { sounds.playClick(); setSelectedCategory('stem'); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 flex items-center space-x-1.5 ${
              selectedCategory === 'stem'
                ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-lime-100 hover:text-lime-800'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-orange-500" />
            <span>Sáng Kiến STEM Xanh</span>
          </button>
        </div>
      </div>

      {/* Main Articles Accordion List */}
      <div className="space-y-4">
        {filteredArticles.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <span className="text-4xl block">🔍</span>
            <h3 className="text-base font-black text-slate-800">Không tìm thấy nội dung phù hợp</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Thử tìm kiếm với từ khóa khác như &quot;rác&quot;, &quot;điện&quot;, &quot;pin&quot;, &quot;khí hậu&quot; hoặc chọn danh mục &quot;Tất Cả&quot;.
            </p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="px-4 py-2 bg-lime-600 text-white rounded-xl text-xs font-bold hover:bg-lime-700 transition-colors"
            >
              Xem tất cả bài viết
            </button>
          </div>
        ) : (
          filteredArticles.map((article) => {
            const isExpanded = expandedArticleId === article.id;
            return (
              <div
                key={article.id}
                id={`article-${article.id}`}
                className={`bg-white rounded-3xl border-2 transition-all overflow-hidden ${
                  isExpanded
                    ? 'border-lime-500 shadow-lg shadow-lime-500/10 ring-1 ring-lime-300'
                    : 'border-slate-200/80 hover:border-lime-300'
                }`}
              >
                {/* Accordion Header */}
                <div
                  onClick={() => handleToggleExpand(article.id)}
                  className="p-5 sm:p-6 cursor-pointer flex items-start justify-between gap-4 bg-gradient-to-r from-white via-white to-lime-50/30 hover:to-lime-50/60 transition-colors"
                >
                  <div className="flex items-start space-x-3.5 sm:space-x-4">
                    <span className="text-3xl sm:text-4xl p-2.5 rounded-2xl bg-lime-100/80 border border-lime-200 shrink-0">
                      {article.icon}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-lime-100 text-lime-900 border border-lime-300">
                          {article.gradeTarget}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold">
                          ⏱️ {article.readingTimeMin} phút đọc
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                        {article.subtitle}
                      </p>
                    </div>
                  </div>

                  <button
                    className={`p-2 rounded-2xl border transition-transform ${
                      isExpanded
                        ? 'bg-lime-600 text-white border-lime-600 rotate-180'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </div>

                {/* Expanded Article Body */}
                {isExpanded && (
                  <div className="p-5 sm:p-7 pt-2 border-t border-lime-100 bg-lime-50/20 space-y-6">
                    {/* Highlight Quote Box */}
                    <div className="bg-gradient-to-r from-lime-100/90 to-emerald-100/70 p-4 rounded-2xl border-l-4 border-lime-600 flex items-start space-x-3">
                      <Sparkles className="w-5 h-5 text-lime-800 shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-slate-800 font-bold italic leading-relaxed">
                        &quot;{article.highlightFact}&quot;
                      </p>
                    </div>

                    {/* Summary */}
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2 flex items-center space-x-1.5">
                        <FileText className="w-4 h-4 text-lime-700" />
                        <span>Tổng Quan Kiến Thức</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {article.summary}
                      </p>
                    </div>

                    {/* Key Core Points */}
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2.5 flex items-center space-x-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Nội Dung Trọng Tâm</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {article.keyPoints.map((point, pIdx) => (
                          <div
                            key={pIdx}
                            className="bg-white p-3.5 rounded-2xl border border-slate-200/80 text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed shadow-2xs"
                          >
                            {point}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Practical Tips For FPT Students */}
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2.5 flex items-center space-x-1.5">
                        <Lightbulb className="w-4 h-4 text-amber-500" />
                        <span>Mẹo Thực Hành Cho Học Sinh FPT Hậu Giang</span>
                      </h4>
                      <div className="space-y-2">
                        {article.practicalTips.map((tip, tIdx) => (
                          <div
                            key={tIdx}
                            className="flex items-start space-x-2.5 bg-amber-50/70 border border-amber-200/80 p-3 rounded-2xl text-xs sm:text-sm text-amber-950 font-semibold"
                          >
                            <span className="text-amber-600 font-black">👉</span>
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Curious Question & Answer */}
                    <div className="bg-slate-900 text-white p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-2">
                      <div className="flex items-center space-x-2 text-lime-400 text-xs font-black uppercase">
                        <HelpCircle className="w-4 h-4" />
                        <span>Góc Khám Phá &amp; Đố Vui Khoa Học</span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-white">
                        ❓ {article.curiousQuestion.q}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal pt-1 border-t border-slate-800">
                        💡 <strong className="text-lime-300">Giải đáp:</strong> {article.curiousQuestion.a}
                      </p>
                    </div>

                    {/* Footer Action of Card */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
                      <span className="text-[11px] text-lime-900 font-bold">
                        Đại sứ môi trường: {profile.name} (Khối {profile.grade} - Lớp {profile.className})
                      </span>
                      <button
                        onClick={() => handleCopySummary(article)}
                        className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-black text-slate-700 transition-all flex items-center space-x-1.5 shadow-2xs"
                      >
                        {copiedTipId === article.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Đã sao chép cẩm nang!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-500" />
                            <span>Sao chép tóm tắt bài học</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Interactive Quick Knowledge Check Widget */}
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-lime-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center space-x-2 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-yellow-200" />
            <span>Thử Thách Ghi Nhớ Nhanh</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black">
            Khẩu trang y tế dùng 1 lần nên bỏ vào thùng rác nào?
          </h3>
          <p className="text-xs sm:text-sm text-orange-50 font-medium">
            Kiểm tra mức độ am hiểu quy chuẩn phân loại rác học đường của bạn:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {[
              { id: 0, text: 'A. Thùng Rác Hữu Cơ (Xanh Lá)', correct: false },
              { id: 1, text: 'B. Thùng Rác Tái Chế (Trắng/Cam)', correct: false },
              { id: 2, text: 'C. Thùng Rác Vô Cơ / Còn Lại', correct: true },
              { id: 3, text: 'D. Vứt vào bồn rửa tay', correct: false }
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => {
                  sounds.playClick();
                  setQuizAnswer(opt.id);
                  setShowQuizResult(true);
                  if (opt.correct) sounds.playCorrect();
                  else sounds.playWrong();
                }}
                className={`p-3.5 rounded-2xl text-left text-xs sm:text-sm font-black transition-all border ${
                  quizAnswer === opt.id
                    ? opt.correct
                      ? 'bg-emerald-600 text-white border-emerald-400 ring-2 ring-white'
                      : 'bg-rose-600 text-white border-rose-400 ring-2 ring-white'
                    : 'bg-white/15 hover:bg-white/25 border-white/20 text-white'
                }`}
              >
                {opt.text}
              </button>
            ))}
          </div>

          {showQuizResult && (
            <div className="p-4 rounded-2xl bg-black/30 backdrop-blur-md border border-white/20 text-xs sm:text-sm animate-fadeIn space-y-1">
              {quizAnswer === 2 ? (
                <p className="text-lime-200 font-black flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Chính xác tuyệt đối! 🎉</span>
                </p>
              ) : (
                <p className="text-rose-200 font-black">
                  Chưa chính xác rồi! Đáp án đúng là C. Thùng Rác Vô Cơ / Còn Lại.
                </p>
              )}
              <p className="text-white/90 text-xs leading-relaxed font-normal">
                Khẩu trang y tế chứa vi sợi nhựa tổng hợp và có nguy cơ lây nhiễm vi khuẩn, không thể tái chế hay ủ phân mà cần được xử lý ở dòng rác vô cơ riêng biệt.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
