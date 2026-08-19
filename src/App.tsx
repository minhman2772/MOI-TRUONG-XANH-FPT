import React, { useState, useEffect } from 'react';
import { StudentProfile, GameType } from './types';
import { Navbar, TabType } from './components/Navbar';
import { StudentProfileModal } from './components/StudentProfileModal';
import { WasteSorterGame } from './components/WasteSorterGame';
import { EnergyPatrolGame } from './components/EnergyPatrolGame';
import { GreenQuizGame } from './components/GreenQuizGame';
import { EcoGarden } from './components/EcoGarden';
import { LeaderboardView } from './components/LeaderboardView';
import { PromptStudio } from './components/PromptStudio';
import { EnvironmentalKnowledge } from './components/EnvironmentalKnowledge';
import { sounds } from './utils/audio';
import { Sparkles, Gamepad2, TreePine, Trophy, FileCode2, Leaf, ShieldCheck, Flame, ArrowRight, Zap, BookOpen } from 'lucide-react';

const STORAGE_KEY = 'ecofpt_student_profile_v1';

const DEFAULT_PROFILE: StudentProfile = {
  name: 'Học Sinh FPT',
  grade: 7,
  className: '7FPT',
  gender: 'male',
  avatarId: '🐜',
  points: 150,
  level: 1,
  treesPlanted: 1,
  co2SavedKg: 5.2,
  badges: ['Tân Binh Xanh']
};

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.avatarId === '🦊' || parsed.avatarId === 'fox') {
          parsed.avatarId = '🐜';
        }
        return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_PROFILE;
  });

  const [activeTab, setActiveTab] = useState<TabType>('games');
  const [activeGame, setActiveGame] = useState<GameType>('sorter');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  const handleAddScore = (addedPoints: number, addedCo2: number) => {
    setProfile((prev) => {
      const newPoints = prev.points + addedPoints;
      const newCo2 = prev.co2SavedKg + addedCo2;
      const newLevel = Math.floor(newPoints / 300) + 1;
      return {
        ...prev,
        points: newPoints,
        co2SavedKg: Number(newCo2.toFixed(1)),
        level: newLevel
      };
    });
  };

  const handleSpendPoints = (cost: number, treesAdded: number, co2Yearly: number) => {
    setProfile((prev) => ({
      ...prev,
      points: Math.max(0, prev.points - cost),
      treesPlanted: prev.treesPlanted + treesAdded,
      co2SavedKg: Number((prev.co2SavedKg + co2Yearly).toFixed(1))
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-50/70 via-slate-50 to-emerald-50/60 text-slate-800 flex flex-col antialiased selection:bg-lime-600 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        profile={profile}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenProfile={() => setIsProfileModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Tab 1: Games Arena */}
        {activeTab === 'games' && (
          <div className="space-y-6">
            {/* Hero Greeting Card in Banana Leaf Green + FPT Orange Branding */}
            <div className="bg-gradient-to-br from-lime-600 via-emerald-700 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden border-2 border-lime-400/40">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <div className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-amber-500 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider w-max mb-3 border border-orange-300/50 shadow-sm text-white">
                    <Flame className="w-3.5 h-3.5 text-yellow-200 fill-yellow-200 animate-bounce" />
                    <span>Trường TH, THCS &amp; THPT FPT Hậu Giang • Sống Xanh</span>
                  </div>

                  {/* Prominent Orange Ambassador Greeting */}
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                    <span className="text-white">Chào mừng Đại Sứ </span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-300 drop-shadow-md font-black">
                      {profile.name || 'Học Sinh FPT'}!
                    </span>
                    <span className="inline-block ml-2 text-2xl">🍃</span>
                  </h1>

                  <p className="text-xs sm:text-sm text-lime-50 mt-2 leading-relaxed font-medium">
                    Đại diện cho <strong className="text-orange-300 font-black underline decoration-orange-400/60">Khối {profile.grade} - Lớp {profile.className}</strong> tham gia các thử thách game hóa, thu thập điểm Eco-XP và đưa lớp mình lên đỉnh bảng xếp hạng Trường TH, THCS &amp; THPT FPT Hậu Giang!
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => { sounds.playClick(); setIsProfileModalOpen(true); }}
                      className="px-4 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 border border-white/30 text-xs font-black transition-all shadow-xs text-white"
                    >
                      Đổi Khối/Lớp ({profile.className})
                    </button>
                    <button
                      onClick={() => { sounds.playClick(); setActiveTab('knowledge'); }}
                      className="px-4.5 py-2.5 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-lime-500 hover:from-orange-400 hover:to-lime-400 text-slate-950 text-xs font-black shadow-lg shadow-orange-950/20 transition-all flex items-center space-x-1.5 transform hover:scale-102"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-slate-950" />
                      <span>Cẩm Nang Kiến Thức</span>
                    </button>
                    <button
                      onClick={() => { sounds.playClick(); setActiveTab('prompt-lab'); }}
                      className="px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-black transition-all flex items-center space-x-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                      <span>Prompt Lab</span>
                    </button>
                  </div>
                </div>

                {/* Quick Stats Pill Panel */}
                <div className="bg-emerald-950/60 backdrop-blur-md border border-lime-400/40 rounded-3xl p-4.5 grid grid-cols-2 gap-3 min-w-[240px] shadow-lg">
                  <div className="text-center p-2.5 rounded-2xl bg-white/10 border border-white/10">
                    <span className="text-[10px] text-orange-300 uppercase font-bold block">Tổng Điểm XP</span>
                    <span className="text-xl font-black text-orange-400">{profile.points}</span>
                  </div>
                  <div className="text-center p-2.5 rounded-2xl bg-white/10 border border-white/10">
                    <span className="text-[10px] text-lime-100 uppercase font-bold block">Giảm CO2</span>
                    <span className="text-xl font-black text-lime-200">{profile.co2SavedKg} kg</span>
                  </div>
                  <div className="text-center p-2.5 rounded-2xl bg-white/10 border border-white/10">
                    <span className="text-[10px] text-teal-200 uppercase font-bold block">Cây Đã Trồng</span>
                    <span className="text-xl font-black text-teal-300">{profile.treesPlanted} cây</span>
                  </div>
                  <div className="text-center p-2.5 rounded-2xl bg-white/10 border border-white/10">
                    <span className="text-[10px] text-lime-200 uppercase font-bold block">Cấp Bậc</span>
                    <span className="text-xs font-black text-white mt-1 block">Level {profile.level}</span>
                  </div>
                </div>
              </div>

              {/* Decorative background circle */}
              <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-12 -top-12 w-64 h-64 bg-lime-300/20 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* Game Selector Sub-bar in Banana Leaf Green */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                id="game-select-sorter"
                onClick={() => { sounds.playClick(); setActiveGame('sorter'); }}
                className={`p-4.5 rounded-3xl border-2 transition-all text-left flex items-center space-x-3.5 ${
                  activeGame === 'sorter'
                    ? 'border-lime-500 bg-gradient-to-r from-lime-50 to-emerald-50/40 shadow-lg shadow-lime-500/15 ring-2 ring-lime-300'
                    : 'border-slate-200 bg-white/90 hover:bg-white hover:border-lime-300'
                }`}
              >
                <span className="text-3xl p-2.5 rounded-2xl bg-lime-100 border border-lime-200 text-lime-800 shrink-0">
                  ⚡
                </span>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h3 className="font-black text-sm text-slate-800">Thần Tốc Phân Loại Rác</h3>
                    {activeGame === 'sorter' && (
                      <span className="w-2 h-2 rounded-full bg-lime-600 animate-ping" />
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">Arcade 45 giây • 4 nhóm rác</p>
                </div>
              </button>

              <button
                id="game-select-patrol"
                onClick={() => { sounds.playClick(); setActiveGame('patrol'); }}
                className={`p-4.5 rounded-3xl border-2 transition-all text-left flex items-center space-x-3.5 ${
                  activeGame === 'patrol'
                    ? 'border-lime-500 bg-gradient-to-r from-lime-50 to-emerald-50/40 shadow-lg shadow-lime-500/15 ring-2 ring-lime-300'
                    : 'border-slate-200 bg-white/90 hover:bg-white hover:border-lime-300'
                }`}
              >
                <span className="text-3xl p-2.5 rounded-2xl bg-teal-100 border border-teal-200 text-teal-700 shrink-0">
                  🔍
                </span>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h3 className="font-black text-sm text-slate-800">Biệt Đội Năng Lượng</h3>
                    {activeGame === 'patrol' && (
                      <span className="w-2 h-2 rounded-full bg-lime-600 animate-ping" />
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">Tuần tra phòng học • Tiết kiệm điện nước</p>
                </div>
              </button>

              <button
                id="game-select-quiz"
                onClick={() => { sounds.playClick(); setActiveGame('quiz'); }}
                className={`p-4.5 rounded-3xl border-2 transition-all text-left flex items-center space-x-3.5 ${
                  activeGame === 'quiz'
                    ? 'border-lime-500 bg-gradient-to-r from-lime-50 to-emerald-50/40 shadow-lg shadow-lime-500/15 ring-2 ring-lime-300'
                    : 'border-slate-200 bg-white/90 hover:bg-white hover:border-lime-300'
                }`}
              >
                <span className="text-3xl p-2.5 rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-700 shrink-0">
                  🧠
                </span>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h3 className="font-black text-sm text-slate-800">Đấu Trí Xanh (Quiz)</h3>
                    {activeGame === 'quiz' && (
                      <span className="w-2 h-2 rounded-full bg-lime-600 animate-ping" />
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">Phân tầng chuẩn Khối 6, 7, 8, 9</p>
                </div>
              </button>
            </div>

            {/* Active Game Window */}
            {activeGame === 'sorter' && (
              <WasteSorterGame profile={profile} onAddScore={handleAddScore} />
            )}
            {activeGame === 'patrol' && (
              <EnergyPatrolGame profile={profile} onAddScore={handleAddScore} />
            )}
            {activeGame === 'quiz' && (
              <GreenQuizGame profile={profile} onAddScore={handleAddScore} />
            )}
          </div>
        )}

        {/* Tab 2: Environmental Knowledge Hub */}
        {activeTab === 'knowledge' && (
          <EnvironmentalKnowledge profile={profile} />
        )}

        {/* Tab 3: Eco Garden */}
        {activeTab === 'garden' && (
          <EcoGarden profile={profile} onSpendPoints={handleSpendPoints} />
        )}

        {/* Tab 4: Leaderboard */}
        {activeTab === 'leaderboard' && (
          <LeaderboardView profile={profile} />
        )}

        {/* Tab 5: Prompt Studio */}
        {activeTab === 'prompt-lab' && (
          <PromptStudio />
        )}
      </main>

      {/* Profile Modal */}
      <StudentProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={profile}
        onSave={(updated) => setProfile(updated)}
      />

      {/* Footer in Banana Leaf Green */}
      <footer className="mt-auto border-t border-lime-300/80 bg-white/95 py-6 text-center text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2 font-bold text-slate-700">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-lime-500 via-lime-600 to-emerald-600 flex items-center justify-center text-white shadow-xs">
              <Leaf className="w-3.5 h-3.5" />
            </div>
            <span>
              EcoEdu • <span className="text-lime-700 font-black">Trường TH, THCS &amp; THPT FPT Hậu Giang</span>: &quot;Thực học - Thực nghiệp - Sống Xanh Bền Vững&quot;
            </span>
          </div>
          <p className="text-[11px] text-lime-800 font-bold">
            FPT Education Hậu Giang • Sắc xanh lá chuối tươi mát &amp; Công nghệ xanh
          </p>
        </div>
      </footer>
    </div>
  );
}

