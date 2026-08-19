import React, { useState } from 'react';
import { StudentProfile, GradeLevel, Gender } from '../types';
import { sounds } from '../utils/audio';
import { X, Award, ShieldCheck, Check, Sparkles, User, School, TreePine } from 'lucide-react';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onSave: (updated: StudentProfile) => void;
}

const AVATAR_OPTIONS = [
  { id: '🐜', label: 'Kiến Sáng FPT', gender: 'other' },
  { id: '🐸', label: 'Cóc Vàng FPT', gender: 'other' },
  { id: '💡', label: 'Kiến Sáng Tạo', gender: 'other' },
  { id: '👨‍🎓', label: 'Học sinh Nam', gender: 'male' },
  { id: '👩‍🎓', label: 'Học sinh Nữ', gender: 'female' },
  { id: '🧑‍💻', label: 'Dev Xanh FPT', gender: 'other' },
  { id: '👧', label: 'Nữ sinh Năng Động', gender: 'female' },
  { id: '👦', label: 'Nam sinh Thể Thao', gender: 'male' },
  { id: '🦉', label: 'Cú Xanh STEM', gender: 'other' },
  { id: '🐼', label: 'Gấu Trúc Eco', gender: 'other' },
  { id: '🤖', label: 'Eco-Bot 4.0', gender: 'other' },
  { id: '🌿', label: 'Mầm Cây FPT', gender: 'other' }
];

export const StudentProfileModal: React.FC<StudentProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSave
}) => {
  const [name, setName] = useState(profile.name);
  const [grade, setGrade] = useState<GradeLevel>(profile.grade);
  const [className, setClassName] = useState(profile.className);
  const [gender, setGender] = useState<Gender>(profile.gender);
  const [avatarId, setAvatarId] = useState(profile.avatarId);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playLevelUp();
    onSave({
      ...profile,
      name: name.trim() || 'Học Sinh FPT',
      grade,
      className: className.trim().toUpperCase() || `${grade}A1`,
      gender,
      avatarId
    });
    onClose();
  };

  const getGradeTheme = (g: GradeLevel) => {
    switch (g) {
      case 6: return 'Khối 6: Khám phá & Phân loại rác';
      case 7: return 'Khối 7: Nguồn nước & Đa dạng sinh học';
      case 8: return 'Khối 8: Năng lượng sạch & Giảm nhựa';
      case 9: return 'Khối 9: Net-Zero & Hành động khí hậu';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border-2 border-lime-300/80 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-lime-100">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-lime-500 to-emerald-600 text-white flex items-center justify-center font-black shadow-md shadow-lime-600/20">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-800 flex items-center space-x-1.5">
                <span>Hồ Sơ Đại Sứ Môi Trường</span>
                <span className="text-[10px] bg-lime-100 text-lime-900 font-extrabold px-2 py-0.5 rounded-md border border-lime-300">FPT Hậu Giang</span>
              </h3>
              <p className="text-xs text-lime-800 font-bold">Trường TH, THCS &amp; THPT FPT Hậu Giang</p>
            </div>
          </div>
          <button
            onClick={() => { sounds.playClick(); onClose(); }}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Name input */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              Họ và Tên Học Sinh
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Nguyễn Văn Nam"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-lime-500 focus:ring-2 focus:ring-lime-200 outline-hidden text-sm font-semibold text-slate-800 transition-all"
            />
          </div>

          {/* Grade Selector (Khối 6, 7, 8, 9) */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Chọn Khối Lớp THCS</span>
              <span className="text-[11px] text-lime-800 font-bold">{getGradeTheme(grade)}</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {([6, 7, 8, 9] as GradeLevel[]).map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => {
                    sounds.playClick();
                    setGrade(g);
                    if (!className || className.startsWith('6') || className.startsWith('7') || className.startsWith('8') || className.startsWith('9')) {
                      setClassName(`${g}A1`);
                    }
                  }}
                  className={`py-2.5 rounded-xl text-xs font-black transition-all border ${
                    grade === g
                      ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white border-lime-500 shadow-md shadow-lime-600/25 scale-102'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-lime-50 hover:border-lime-300'
                  }`}
                >
                  Khối {g}
                </button>
              ))}
            </div>
          </div>

          {/* Class & Gender Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5 flex items-center space-x-1">
                <School className="w-3.5 h-3.5 text-lime-700" />
                <span>Lớp Học Của Bạn</span>
              </label>
              <input
                type="text"
                required
                value={className}
                onChange={(e) => setClassName(e.target.value.toUpperCase())}
                placeholder="VD: 6A1, 7FPT, 8B2, 9K1"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-lime-500 focus:ring-2 focus:ring-lime-200 outline-hidden text-sm font-black text-slate-800 transition-all uppercase"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Giới Tính
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { key: 'male', label: 'Nam' },
                  { key: 'female', label: 'Nữ' },
                  { key: 'other', label: 'Khác' }
                ].map((item) => (
                  <button
                    type="button"
                    key={item.key}
                    onClick={() => {
                      sounds.playClick();
                      setGender(item.key as Gender);
                    }}
                    className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                      gender === item.key
                        ? 'bg-lime-600 text-white border-lime-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Avatar Selector */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              Chọn Linh Vật / Avatar Đại Sứ Xanh
            </label>
            <div className="grid grid-cols-4 gap-2">
              {AVATAR_OPTIONS.map((av) => (
                <button
                  type="button"
                  key={av.id}
                  onClick={() => {
                    sounds.playClick();
                    setAvatarId(av.id);
                  }}
                  className={`p-2.5 rounded-2xl flex flex-col items-center justify-center transition-all border relative ${
                    avatarId === av.id
                      ? 'bg-gradient-to-b from-lime-50 to-emerald-50 border-lime-500 ring-2 ring-lime-300 shadow-xs scale-105'
                      : 'bg-slate-50 border-slate-200 hover:bg-lime-50/50 hover:border-lime-200'
                  }`}
                >
                  <span className="text-2xl mb-1">{av.id}</span>
                  <span className="text-[10px] font-bold text-slate-700 text-center leading-tight truncate w-full">
                    {av.label}
                  </span>
                  {avatarId === av.id && (
                    <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-lime-600 rounded-full text-white flex items-center justify-center text-[10px] shadow-xs">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Achievements Summary Box */}
          <div className="bg-gradient-to-r from-lime-50 via-emerald-50/50 to-green-50 border border-lime-300 rounded-2xl p-3.5 grid grid-cols-3 gap-2 text-center shadow-xs">
            <div>
              <span className="text-[10px] text-slate-600 font-bold block">Tổng Điểm XP</span>
              <span className="text-sm font-black text-lime-800 flex items-center justify-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 fill-lime-500 text-lime-600" />
                <span>{profile.points}</span>
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-600 font-bold block">Giảm CO2</span>
              <span className="text-sm font-black text-emerald-800 flex items-center justify-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{profile.co2SavedKg.toFixed(1)} kg</span>
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-600 font-bold block">Cây Đã Trồng</span>
              <span className="text-sm font-black text-teal-800 flex items-center justify-center space-x-1">
                <TreePine className="w-3.5 h-3.5" />
                <span>{profile.treesPlanted} cây</span>
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex space-x-3 pt-2">
            <button
              type="button"
              onClick={() => { sounds.playClick(); onClose(); }}
              className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-colors"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 hover:from-lime-600 hover:to-emerald-700 text-white font-black text-xs shadow-md shadow-lime-600/25 transition-all flex items-center justify-center space-x-1.5 transform hover:scale-102"
            >
              <Award className="w-4 h-4" />
              <span>Lưu & Bắt Đầu Chơi</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
