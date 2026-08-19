import React, { useState } from 'react';
import { PROMPT_TEMPLATES } from '../data/gameData';
import { GradeLevel, PromptTemplate } from '../types';
import { sounds } from '../utils/audio';
import { Copy, Check, Sparkles, Terminal, FileText, Sliders, ShieldCheck, Flame } from 'lucide-react';

export const PromptStudio: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Custom Prompt Builder state
  const [customGrade, setCustomGrade] = useState<GradeLevel>(7);
  const [customClass, setCustomClass] = useState('7FPT');
  const [customFocus, setCustomFocus] = useState('all');
  const [customStyle, setCustomStyle] = useState('fpt-spirit');

  const handleCopy = (text: string, id: string) => {
    sounds.playCorrect();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const generateDynamicPrompt = () => {
    let focusDesc = 'Phân loại rác 4 nhóm, Tuần tra năng lượng phòng học & Đấu trí Xanh Net-Zero';
    if (customFocus === 'sorting') focusDesc = 'Tập trung sâu vào Thử thách thần tốc phân loại rác (Hữu cơ, Tái chế, Nguy hại, Vô cơ) kèm lý giải khoa học';
    if (customFocus === 'energy') focusDesc = 'Tập trung vào Biệt đội tuần tra năng lượng lớp học: Khắc phục lãng phí điện, nước, điều hòa, tính toán kg CO2 cắt giảm';
    if (customFocus === 'stem') focusDesc = 'Tập trung vào Sáng kiến STEM Xanh: Dự án trồng cây ảo, vườn rau thủy canh và tính toán dấu chân carbon lớp học';

    return `Tạo WebApp Game tương tác Môi Trường Xanh phong cách Trường TH, THCS & THPT FPT Hậu Giang:
- Đối tượng: Học sinh Khối ${customGrade} (Lớp ${customClass}), linh vật Kiến Sáng FPT (🐜💡), hỗ trợ avatar theo Giới tính (Nam/Nữ/Mascot).
- Trải nghiệm cốt lõi: ${focusDesc}.
- Cơ chế FPT: Hệ thống tính điểm F-Green XP, Vườn cây ảo lớp học, Bảng xếp hạng thi đua giữa các Lớp và Khối lớp.
- Thiết kế: Giao diện trực quan hiện đại, tone màu Xanh Lá Chuối sinh thái thân thiện môi trường, âm thanh sống động, mượt mà trên máy tính và iPad học tập.`;
  };

  const dynamicPromptText = generateDynamicPrompt();

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-lime-600 via-lime-700 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5 text-lime-200" />
            <span>FPT Education AI Studio Prompt Lab</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            Bộ Prompt Chuẩn Google AI Studio Môi Trường THCS
          </h2>
          <p className="text-xs sm:text-sm text-lime-100 mt-2 leading-relaxed">
            Tuyển tập các prompt ngắn gọn, súc tích, chuẩn tinh thần FPT: &quot;Thực học thực nghiệp, tương tác game hóa, phân tầng theo khối lớp &amp; giới tính&quot;.
          </p>
        </div>
      </div>

      {/* Interactive Custom Prompt Builder */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-lime-200/80 shadow-md">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-lime-700" />
            <h3 className="text-lg font-black text-slate-800">
              Trình Tùy Biến Prompt Theo Khối Lớp & Mục Tiêu
            </h3>
          </div>
          <span className="text-xs font-bold text-lime-900 bg-lime-100/80 border border-lime-300 px-3 py-1 rounded-xl">
            Tự Động Sinh Prompt AI Studio
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
              Chọn Khối Lớp
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {([6, 7, 8, 9] as GradeLevel[]).map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    sounds.playClick();
                    setCustomGrade(g);
                    setCustomClass(`${g}FPT`);
                  }}
                  className={`py-2 rounded-xl text-xs font-black transition-all border ${
                    customGrade === g
                      ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white border-lime-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-lime-50 hover:border-lime-300'
                  }`}
                >
                  Khối {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
              Mã Lớp Học
            </label>
            <input
              type="text"
              value={customClass}
              onChange={(e) => setCustomClass(e.target.value.toUpperCase())}
              placeholder="VD: 6A1, 7FPT, 8B"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 uppercase focus:border-lime-500 focus:ring-2 focus:ring-lime-200 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
              Trọng Tâm Giáo Dục
            </label>
            <select
              value={customFocus}
              onChange={(e) => setCustomFocus(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:border-lime-500 focus:ring-2 focus:ring-lime-200 outline-hidden bg-white"
            >
              <option value="all">Toàn diện (Rác, Năng lượng, Quiz)</option>
              <option value="sorting">Chuyên sâu Phân Loại Rác 4 Nhóm</option>
              <option value="energy">Tuần Tra Năng Lượng & Net-Zero</option>
              <option value="stem">Dự án STEM Vườn Cây & Carbon</option>
            </select>
          </div>
        </div>

        {/* Generated Prompt Output Box */}
        <div className="bg-slate-900 rounded-2xl p-5 text-slate-100 font-mono text-xs relative group border border-slate-800">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-[11px] text-slate-400">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-lime-400" />
              <span>Prompt Xuất Ra (Chuẩn FPT Education)</span>
            </div>

            <button
              onClick={() => handleCopy(dynamicPromptText, 'dynamic-prompt')}
              className="flex items-center space-x-1.5 bg-lime-600 hover:bg-lime-500 text-white px-3 py-1.5 rounded-xl font-sans font-bold text-xs transition-all shadow-xs"
            >
              {copiedId === 'dynamic-prompt' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Đã Sao Chép!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Sao Chép Prompt</span>
                </>
              )}
            </button>
          </div>

          <p className="whitespace-pre-wrap leading-relaxed text-lime-300 font-sans text-xs sm:text-sm">
            {dynamicPromptText}
          </p>
        </div>
      </div>

      {/* Ready-to-use Prompt Cards List */}
      <div className="space-y-4">
        <h3 className="text-base font-black text-slate-800 flex items-center space-x-2">
          <FileText className="w-4 h-4 text-lime-700" />
          <span>Thư Viện Prompt Mẫu FPT Sẵn Dùng Cho AI Studio</span>
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {PROMPT_TEMPLATES.map((tmpl) => (
            <div
              key={tmpl.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-lime-300 transition-all shadow-xs space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lime-100 text-lime-900 border border-lime-300">
                    {tmpl.category}
                  </span>
                  <h4 className="font-black text-slate-800 text-base mt-1.5">
                    {tmpl.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">{tmpl.description}</p>
                </div>

                <button
                  onClick={() => handleCopy(tmpl.promptText, tmpl.id)}
                  className="flex items-center space-x-1.5 bg-slate-100 hover:bg-lime-600 hover:text-white text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs"
                >
                  {copiedId === tmpl.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-lime-600 group-hover:text-white" />
                      <span className="text-lime-700 group-hover:text-white">Đã Copy!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 text-xs text-slate-700 whitespace-pre-wrap leading-relaxed font-mono">
                {tmpl.promptText}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
