import React from 'react';
import { StudentProfile } from '../types';
import { sounds } from '../utils/audio';
import { Leaf, Volume2, VolumeX, User, Sparkles, Trophy, TreePine, Gamepad2, FileCode2, BookOpen } from 'lucide-react';

export type TabType = 'games' | 'knowledge' | 'garden' | 'leaderboard' | 'prompt-lab';

interface NavbarProps {
  profile: StudentProfile;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  activeTab,
  setActiveTab,
  onOpenProfile,
}) => {
  const [isMuted, setIsMuted] = React.useState(sounds.getMuted());

  const toggleAudio = () => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
    if (!muted) sounds.playClick();
  };

  const getLevelTitle = (lvl: number) => {
    if (lvl >= 5) return 'Chiến Binh Net-Zero';
    if (lvl >= 3) return 'Hiệp Sĩ Môi Trường';
    return 'Tân Binh Xanh FPT';
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-lime-300/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { sounds.playClick(); setActiveTab('games'); }}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-lime-400 via-lime-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-lime-500/30 text-white font-black text-xl ring-2 ring-lime-300">
              <Leaf className="w-6 h-6 animate-pulse text-white fill-white/20" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-black text-lg text-slate-800 tracking-tight">
                  Eco<span className="text-lime-600">Edu</span> <span className="text-emerald-800 font-extrabold">THCS</span>
                </span>
                <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-xs">
                  FPT Edu
                </span>
              </div>
              <p className="text-xs text-lime-800 font-bold flex items-center space-x-1">
                <span>Trường TH, THCS &amp; THPT FPT Hậu Giang</span>
                <span className="text-lime-500">•</span>
                <span>Công Nghệ Xanh</span>
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-lime-50/80 p-1.5 rounded-2xl border border-lime-200/80 shadow-inner">
            <button
              id="nav-tab-games"
              onClick={() => { sounds.playClick(); setActiveTab('games'); }}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                activeTab === 'games'
                  ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-md shadow-lime-600/25'
                  : 'text-slate-600 hover:text-lime-800 hover:bg-white/80'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Đấu Trường Xanh</span>
            </button>

            <button
              id="nav-tab-knowledge"
              onClick={() => { sounds.playClick(); setActiveTab('knowledge'); }}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                activeTab === 'knowledge'
                  ? 'bg-gradient-to-r from-orange-500 via-amber-500 to-lime-600 text-white shadow-md shadow-orange-500/25'
                  : 'text-slate-600 hover:text-orange-700 hover:bg-white/80'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Kiến Thức Môi Trường</span>
            </button>

            <button
              id="nav-tab-garden"
              onClick={() => { sounds.playClick(); setActiveTab('garden'); }}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                activeTab === 'garden'
                  ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-md shadow-lime-600/25'
                  : 'text-slate-600 hover:text-lime-800 hover:bg-white/80'
              }`}
            >
              <TreePine className="w-4 h-4" />
              <span>Vườn Cây FPT</span>
              {profile.treesPlanted > 0 && (
                <span className="text-[10px] bg-emerald-800 text-white px-1.5 py-0.2 rounded-full font-black">
                  {profile.treesPlanted}
                </span>
              )}
            </button>

            <button
              id="nav-tab-leaderboard"
              onClick={() => { sounds.playClick(); setActiveTab('leaderboard'); }}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                activeTab === 'leaderboard'
                  ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-md shadow-lime-600/25'
                  : 'text-slate-600 hover:text-lime-800 hover:bg-white/80'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Bảng Xếp Hạng</span>
            </button>

            <button
              id="nav-tab-prompt-lab"
              onClick={() => { sounds.playClick(); setActiveTab('prompt-lab'); }}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                activeTab === 'prompt-lab'
                  ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-md shadow-lime-600/25'
                  : 'text-slate-600 hover:text-lime-800 hover:bg-white/80'
              }`}
            >
              <FileCode2 className="w-4 h-4" />
              <span>Prompt FPT</span>
            </button>
          </nav>

          {/* Right Action Bar (Points & Student Profile) */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Audio Toggle */}
            <button
              id="audio-toggle-btn"
              onClick={toggleAudio}
              title={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="p-2 rounded-xl text-slate-500 hover:text-lime-800 hover:bg-lime-50 transition-colors border border-transparent hover:border-lime-200"
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-rose-500" /> : <Volume2 className="w-5 h-5 text-lime-600" />}
            </button>

            {/* Points pill in Banana Leaf Green */}
            <div className="flex items-center space-x-1.5 bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white px-3.5 py-1.5 rounded-xl text-xs font-black shadow-sm shadow-lime-600/25">
              <Sparkles className="w-3.5 h-3.5 fill-lime-200 text-lime-200" />
              <span>{profile.points}</span>
              <span className="text-[10px] text-lime-100 font-extrabold">XP</span>
            </div>

            {/* Profile Avatar Card Button */}
            <button
              id="student-profile-trigger"
              onClick={() => { sounds.playClick(); onOpenProfile(); }}
              className="flex items-center space-x-2 bg-gradient-to-r from-lime-50 via-lime-100/60 to-emerald-50 hover:from-lime-100 hover:to-emerald-100 border-2 border-lime-400 pl-2 pr-3 py-1.5 rounded-2xl transition-all shadow-xs text-left group"
            >
              <span className="text-2xl leading-none transform group-hover:scale-110 transition-transform">{profile.avatarId}</span>
              <div className="hidden sm:block">
                <div className="flex items-center space-x-1">
                  <span className="text-xs font-black text-slate-800 max-w-[100px] truncate">{profile.name}</span>
                  <span className="text-[10px] font-black bg-lime-700 text-white px-1.5 py-0.2 rounded-md">
                    Lớp {profile.className}
                  </span>
                </div>
                <p className="text-[10px] text-lime-800 font-extrabold">{getLevelTitle(profile.level)} (Khối {profile.grade})</p>
              </div>
              <User className="w-4 h-4 text-lime-700 sm:hidden" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-100 text-xs font-bold overflow-x-auto">
          <button
            onClick={() => { sounds.playClick(); setActiveTab('games'); }}
            className={`flex flex-col items-center space-y-0.5 py-1 px-1.5 rounded-lg shrink-0 ${
              activeTab === 'games' ? 'text-lime-700 font-black' : 'text-slate-500'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Trò Chơi</span>
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('knowledge'); }}
            className={`flex flex-col items-center space-y-0.5 py-1 px-1.5 rounded-lg shrink-0 ${
              activeTab === 'knowledge' ? 'text-orange-600 font-black' : 'text-slate-500'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Kiến Thức</span>
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('garden'); }}
            className={`flex flex-col items-center space-y-0.5 py-1 px-1.5 rounded-lg shrink-0 ${
              activeTab === 'garden' ? 'text-lime-700 font-black' : 'text-slate-500'
            }`}
          >
            <TreePine className="w-4 h-4" />
            <span>Vườn Cây ({profile.treesPlanted})</span>
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('leaderboard'); }}
            className={`flex flex-col items-center space-y-0.5 py-1 px-1.5 rounded-lg shrink-0 ${
              activeTab === 'leaderboard' ? 'text-lime-700 font-black' : 'text-slate-500'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Xếp Hạng</span>
          </button>
          <button
            onClick={() => { sounds.playClick(); setActiveTab('prompt-lab'); }}
            className={`flex flex-col items-center space-y-0.5 py-1 px-1.5 rounded-lg shrink-0 ${
              activeTab === 'prompt-lab' ? 'text-lime-700 font-black' : 'text-slate-500'
            }`}
          >
            <FileCode2 className="w-4 h-4" />
            <span>Prompt</span>
          </button>
        </div>
      </div>
    </header>
  );
};
