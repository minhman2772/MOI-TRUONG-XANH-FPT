import React, { useState } from 'react';
import { LeaderboardEntry, StudentProfile, GradeLevel } from '../types';
import { INITIAL_LEADERBOARD } from '../data/gameData';
import { sounds } from '../utils/audio';
import { Trophy, Medal, Users, School, Sparkles, Wind, TreePine, PieChart } from 'lucide-react';

interface LeaderboardViewProps {
  profile: StudentProfile;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ profile }) => {
  const [boardType, setBoardType] = useState<'individual' | 'classes' | 'grades' | 'analytics'>('individual');
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>('all');

  // Combine user profile into leaderboard
  const allEntries: LeaderboardEntry[] = [
    {
      id: 'current-user',
      name: `${profile.name} (Bạn)`,
      className: profile.className,
      grade: profile.grade,
      gender: profile.gender,
      points: profile.points,
      co2Saved: profile.co2SavedKg,
      trees: profile.treesPlanted,
      avatar: profile.avatarId
    },
    ...INITIAL_LEADERBOARD
  ].sort((a, b) => b.points - a.points);

  const filteredEntries = gradeFilter === 'all'
    ? allEntries
    : allEntries.filter((e) => e.grade === gradeFilter);

  // Group by Class
  const classScores: Record<string, { name: string; grade: GradeLevel; totalPoints: number; totalCo2: number; studentCount: number }> = {};
  allEntries.forEach((e) => {
    if (!classScores[e.className]) {
      classScores[e.className] = {
        name: e.className,
        grade: e.grade,
        totalPoints: 0,
        totalCo2: 0,
        studentCount: 0
      };
    }
    classScores[e.className].totalPoints += e.points;
    classScores[e.className].totalCo2 += e.co2Saved;
    classScores[e.className].studentCount += 1;
  });

  const sortedClasses = Object.values(classScores).sort((a, b) => b.totalPoints - a.totalPoints);

  // Group by Grade (6, 7, 8, 9)
  const gradeScores: Record<number, { grade: number; totalPoints: number; totalCo2: number; studentCount: number }> = {
    6: { grade: 6, totalPoints: 0, totalCo2: 0, studentCount: 0 },
    7: { grade: 7, totalPoints: 0, totalCo2: 0, studentCount: 0 },
    8: { grade: 8, totalPoints: 0, totalCo2: 0, studentCount: 0 },
    9: { grade: 9, totalPoints: 0, totalCo2: 0, studentCount: 0 }
  };

  allEntries.forEach((e) => {
    if (gradeScores[e.grade]) {
      gradeScores[e.grade].totalPoints += e.points;
      gradeScores[e.grade].totalCo2 += e.co2Saved;
      gradeScores[e.grade].studentCount += 1;
    }
  });

  // Gender Analytics
  const maleCount = allEntries.filter((e) => e.gender === 'male').length;
  const femaleCount = allEntries.filter((e) => e.gender === 'female').length;
  const otherCount = allEntries.filter((e) => e.gender === 'other').length;
  const totalCount = allEntries.length;

  const maleXP = allEntries.filter((e) => e.gender === 'male').reduce((a, c) => a + c.points, 0);
  const femaleXP = allEntries.filter((e) => e.gender === 'female').reduce((a, c) => a + c.points, 0);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-md">
      {/* Top Title */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center space-x-2">
            <Trophy className="w-7 h-7 text-amber-500" />
            <h2 className="text-xl sm:text-2xl font-black text-slate-800">
              Bảng Vàng FPT Eco Cup • FPT Hậu Giang
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Tôn vinh các cá nhân, lớp học và khối lớp có đóng góp bảo vệ môi trường xuất sắc nhất tại Trường TH, THCS &amp; THPT FPT Hậu Giang
          </p>
        </div>

        {/* View Switchers */}
        <div className="flex items-center space-x-1.5 bg-slate-100 p-1.5 rounded-2xl border border-emerald-100">
          <button
            onClick={() => { sounds.playClick(); setBoardType('individual'); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              boardType === 'individual'
                ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md shadow-emerald-600/20'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
          >
            Cá Nhân
          </button>
          <button
            onClick={() => { sounds.playClick(); setBoardType('classes'); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              boardType === 'classes'
                ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md shadow-emerald-600/20'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
          >
            Theo Lớp
          </button>
          <button
            onClick={() => { sounds.playClick(); setBoardType('grades'); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              boardType === 'grades'
                ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md shadow-emerald-600/20'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
          >
            Khối Lớp
          </button>
          <button
            onClick={() => { sounds.playClick(); setBoardType('analytics'); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              boardType === 'analytics'
                ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md shadow-emerald-600/20'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
          >
            Thống Kê Giới Tính
          </button>
        </div>
      </div>

      {/* Individual Leaderboard */}
      {boardType === 'individual' && (
        <div className="mt-6 space-y-4">
          {/* Grade filter pills */}
          <div className="flex items-center space-x-2 pb-2 overflow-x-auto">
            <span className="text-xs font-bold text-slate-700 whitespace-nowrap">Lọc Khối:</span>
            {['all', 6, 7, 8, 9].map((g) => (
              <button
                key={g.toString()}
                onClick={() => { sounds.playClick(); setGradeFilter(g as typeof gradeFilter); }}
                className={`px-3.5 py-1 rounded-xl text-xs font-black border transition-all ${
                  gradeFilter === g
                    ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white border-emerald-600 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-200'
                }`}
              >
                {g === 'all' ? 'Tất Cả Khối' : `Khối ${g}`}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredEntries.map((entry, index) => {
              const isCurrentUser = entry.id === 'current-user';
              let rankBadge = `${index + 1}`;
              let rankStyle = 'bg-slate-100 text-slate-600 font-bold';

              if (index === 0) {
                rankBadge = '🥇';
                rankStyle = 'bg-amber-100 text-amber-800 font-black text-base';
              } else if (index === 1) {
                rankBadge = '🥈';
                rankStyle = 'bg-slate-200 text-slate-700 font-black text-base';
              } else if (index === 2) {
                rankBadge = '🥉';
                rankStyle = 'bg-orange-100 text-orange-800 font-black text-base';
              }

              return (
                <div
                  key={entry.id}
                  className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    isCurrentUser
                      ? 'bg-emerald-50/80 border-emerald-400 ring-2 ring-emerald-200 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs shrink-0 ${rankStyle}`}>
                      {rankBadge}
                    </span>
                    <span className="text-2xl">{entry.avatar}</span>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-extrabold text-slate-800 text-sm">
                          {entry.name}
                        </h4>
                        <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.2 rounded-md">
                          Lớp {entry.className}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
                          ({entry.gender === 'male' ? 'Nam' : entry.gender === 'female' ? 'Nữ' : 'Khác'})
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 text-[11px] text-slate-500 mt-0.5">
                        <span>Giảm {entry.co2Saved.toFixed(1)}kg CO2</span>
                        <span>• {entry.trees} cây xanh</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 text-sm font-black text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
                    <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{entry.points} XP</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Class Leaderboard */}
      {boardType === 'classes' && (
        <div className="mt-6 space-y-3">
          {sortedClasses.map((c, index) => (
            <div
              key={c.name}
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/60 flex items-center justify-between hover:bg-emerald-50/40 transition-all"
            >
              <div className="flex items-center space-x-3.5">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center">
                  #{index + 1}
                </span>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-black text-base text-slate-800">Lớp {c.name}</h4>
                    <span className="text-xs font-bold text-slate-500">(Khối {c.grade})</span>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    {c.studentCount} Đại sứ xanh tham gia
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right hidden sm:block">
                  <span className="text-xs text-teal-700 font-bold block">
                    Giảm {c.totalCo2.toFixed(1)}kg CO2
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">Tác động lớp học</span>
                </div>

                <div className="bg-amber-100 text-amber-900 border border-amber-200 px-4 py-2 rounded-xl font-black text-sm">
                  {c.totalPoints} XP
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Grade Leaderboard */}
      {boardType === 'grades' && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[6, 7, 8, 9].map((g) => {
            const data = gradeScores[g];
            return (
              <div
                key={g}
                className="p-5 rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-8 h-8 rounded-xl bg-emerald-700 text-white font-black text-sm flex items-center justify-center">
                      K{g}
                    </span>
                    <h4 className="font-black text-base text-slate-800">Học Sinh Khối {g}</h4>
                  </div>
                  <span className="text-xs font-black text-amber-700 bg-amber-100 px-2.5 py-1 rounded-xl">
                    {data.totalPoints} XP
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-600 pt-2 border-t border-emerald-100">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Giảm Phát Thải</span>
                    <span className="text-teal-700">{data.totalCo2.toFixed(1)} kg CO2</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Số Học Sinh</span>
                    <span className="text-slate-800">{data.studentCount} thành viên</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Gender & Participation Analytics */}
      {boardType === 'analytics' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-4 text-center">
              <span className="text-3xl block mb-1">👦</span>
              <span className="text-xs text-slate-500 font-bold block">Học Sinh Nam</span>
              <span className="text-xl font-black text-blue-800">{maleCount} ({Math.round((maleCount / totalCount) * 100)}%)</span>
              <span className="text-[11px] text-blue-600 font-semibold block mt-1">{maleXP} XP đóng góp</span>
            </div>

            <div className="bg-pink-50/80 border border-pink-200 rounded-2xl p-4 text-center">
              <span className="text-3xl block mb-1">👧</span>
              <span className="text-xs text-slate-500 font-bold block">Học Sinh Nữ</span>
              <span className="text-xl font-black text-pink-800">{femaleCount} ({Math.round((femaleCount / totalCount) * 100)}%)</span>
              <span className="text-[11px] text-pink-600 font-semibold block mt-1">{femaleXP} XP đóng góp</span>
            </div>

            <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 text-center">
              <span className="text-3xl block mb-1">🌱</span>
              <span className="text-xs text-slate-500 font-bold block">Tổng Tác Động Xanh</span>
              <span className="text-xl font-black text-emerald-800">{allEntries.reduce((a, c) => a + c.co2Saved, 0).toFixed(0)} kg CO2</span>
              <span className="text-[11px] text-emerald-700 font-semibold block mt-1">{allEntries.reduce((a, c) => a + c.trees, 0)} cây trồng học đường</span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs text-slate-600 leading-relaxed">
            <p>
              💡 <strong>Thông điệp bình đẳng giới FPT Education:</strong> Các thử thách môi trường được thiết kế đa dạng phù hợp cho cả học sinh nam và nữ (từ game tốc độ phân loại rác, tư duy logic tuần tra năng lượng đến kiến thức khoa học tự nhiên). Cả nam sinh và nữ sinh đều là những hạt nhân tiên phong cho trường học không rác thải nhựa.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
