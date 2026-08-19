import React, { useState, useEffect, useCallback } from 'react';
import { WasteItem, StudentProfile } from '../types';
import { WASTE_ITEMS } from '../data/gameData';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Timer, Award, Zap, RotateCcw, ArrowRight, ShieldCheck, CheckCircle2, XCircle } from 'lucide-react';

interface WasteSorterGameProps {
  profile: StudentProfile;
  onAddScore: (points: number, co2: number) => void;
}

const BINS = [
  {
    type: 'organic',
    title: 'Rác Hữu Cơ',
    desc: 'Vỏ trái cây, thức ăn, lá cây',
    color: 'border-emerald-500 bg-emerald-50/90 text-emerald-950',
    btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    icon: '🌱'
  },
  {
    type: 'recyclable',
    title: 'Rác Tái Chế',
    desc: 'Chai nhựa, giấy, lon nhôm, vỏ hộp',
    color: 'border-orange-500 bg-orange-50/90 text-orange-950',
    btnBg: 'bg-orange-600 hover:bg-orange-700 text-white',
    icon: '♻️'
  },
  {
    type: 'hazardous',
    title: 'Rác Nguy Hại',
    desc: 'Pin, bóng đèn, rác điện tử',
    color: 'border-rose-500 bg-rose-50/90 text-rose-950',
    btnBg: 'bg-rose-600 hover:bg-rose-700 text-white',
    icon: '☣️'
  },
  {
    type: 'residual',
    title: 'Rác Còn Lại (Vô cơ)',
    desc: 'Hộp xốp, túi nilon, khẩu trang',
    color: 'border-slate-400 bg-slate-100 text-slate-800',
    btnBg: 'bg-slate-700 hover:bg-slate-800 text-white',
    icon: '🗑️'
  }
];

export const WasteSorterGame: React.FC<WasteSorterGameProps> = ({
  profile,
  onAddScore
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledItems, setShuffledItems] = useState<WasteItem[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string; fact: string } | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const shuffle = () => {
    const list = [...WASTE_ITEMS].sort(() => Math.random() - 0.5);
    setShuffledItems(list);
    setCurrentIndex(0);
  };

  const startGame = () => {
    sounds.playAction();
    shuffle();
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setTimeLeft(45);
    setFeedback(null);
    setGameOver(false);
    setIsPlaying(true);
  };

  const endGame = useCallback(() => {
    setIsPlaying(false);
    setGameOver(true);
    sounds.playLevelUp();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    // Add points & CO2 to global state
    const co2Gained = (score * 0.05);
    onAddScore(score, co2Gained);
  }, [score, onAddScore]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            endGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, endGame]);

  const currentItem = shuffledItems[currentIndex] || WASTE_ITEMS[0];

  const handleSort = (selectedCategory: string) => {
    if (!isPlaying || !currentItem) return;

    const isCorrect = currentItem.category === selectedCategory;

    if (isCorrect) {
      sounds.playCorrect();
      const comboMultiplier = Math.min(streak + 1, 4);
      const pointsAdded = 20 * comboMultiplier;
      setScore((prev) => prev + pointsAdded);
      setStreak((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
      setFeedback({
        isCorrect: true,
        text: `Chính xác! (+${pointsAdded} XP ${streak >= 2 ? `• Combo x${comboMultiplier}` : ''})`,
        fact: currentItem.fact
      });
    } else {
      sounds.playWrong();
      setStreak(0);
      setFeedback({
        isCorrect: false,
        text: `Chưa đúng! "${currentItem.name}" thuộc nhóm: ${currentItem.categoryName}`,
        fact: currentItem.fact
      });
    }

    // Move to next item
    if (currentIndex + 1 < shuffledItems.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Re-shuffle if runs out
      const more = [...WASTE_ITEMS].sort(() => Math.random() - 0.5);
      setShuffledItems(more);
      setCurrentIndex(0);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-lime-200/80 shadow-md">
      {/* Header info */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-2xl">⚡</span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800">
              Thần Tốc Phân Loại Rác THCS
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Rèn luyện kỹ năng phân loại rác tại nguồn cho học sinh <strong className="text-lime-800 font-bold">Khối {profile.grade} - Lớp {profile.className}</strong>
          </p>
        </div>

        {/* Live game counters */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 bg-slate-100 px-3.5 py-2 rounded-2xl text-xs font-black text-slate-700">
            <Timer className={`w-4 h-4 ${timeLeft <= 10 && isPlaying ? 'text-rose-600 animate-bounce' : 'text-slate-500'}`} />
            <span>{timeLeft}s</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-lime-50 border border-lime-300 px-3.5 py-2 rounded-2xl text-xs font-black text-lime-900">
            <Award className="w-4 h-4 text-lime-600" />
            <span>{score} XP</span>
          </div>

          {streak > 1 && (
            <div className="flex items-center space-x-1 bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white px-3 py-2 rounded-2xl text-xs font-black animate-pulse shadow-sm shadow-lime-600/30">
              <Zap className="w-3.5 h-3.5 fill-lime-200 text-lime-200" />
              <span>x{Math.min(streak, 4)}</span>
            </div>
          )}
        </div>
      </div>

      {!isPlaying && !gameOver && (
        <div className="py-12 text-center max-w-lg mx-auto space-y-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-lime-500 to-emerald-600 flex items-center justify-center text-4xl shadow-xl shadow-lime-600/25 text-white">
            ♻️
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-800">Sẵn Sàng Thử Thách Phân Loại Rác?</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Bạn có <strong>45 giây</strong> để phân loại chuẩn xác từng món rác vào 4 thùng rác học đường. Chuỗi phân loại đúng liên tiếp (Combo) sẽ nhân đôi, nhân ba số điểm XP cho lớp của bạn!
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left">
            {BINS.map((bin) => (
              <div key={bin.type} className={`p-3 rounded-2xl border text-xs ${bin.color}`}>
                <div className="text-lg">{bin.icon}</div>
                <div className="font-bold mt-1">{bin.title}</div>
                <div className="text-[10px] opacity-80 mt-0.5">{bin.desc}</div>
              </div>
            ))}
          </div>

          <button
            onClick={startGame}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 hover:from-lime-600 hover:to-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-lime-600/25 transition-all scale-100 hover:scale-103 active:scale-97 flex items-center justify-center space-x-2 mx-auto"
          >
            <span>Bắt Đầu Ngay (45s)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {isPlaying && currentItem && (
        <div className="mt-6 space-y-6">
          {/* Current item to classify */}
          <div className="bg-gradient-to-b from-slate-50 to-lime-50/50 rounded-3xl p-6 sm:p-8 border border-lime-200 text-center relative overflow-hidden">
            <span className="text-6xl sm:text-7xl block transform transition-transform hover:scale-110 duration-200">
              {currentItem.icon}
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-slate-800 mt-3">
              {currentItem.name}
            </h3>
            <span className="inline-block mt-2 text-xs font-bold text-lime-900 bg-lime-100/90 border border-lime-300 px-3 py-1 rounded-full">
              Hãy chọn đúng thùng rác dưới đây 👇
            </span>

            {/* Quick feedback banner */}
            {feedback && (
              <div className={`mt-4 p-3 rounded-2xl text-xs flex items-center justify-center space-x-2 transition-all ${
                feedback.isCorrect
                  ? 'bg-lime-100 text-lime-950 border border-lime-400'
                  : 'bg-rose-100 text-rose-900 border border-rose-300'
              }`}>
                {feedback.isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-lime-700 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                )}
                <span className="font-bold">{feedback.text}</span>
              </div>
            )}
          </div>

          {/* 4 Interactive Waste Bins */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {BINS.map((bin) => (
              <button
                key={bin.type}
                onClick={() => handleSort(bin.type)}
                className={`group p-4 sm:p-5 rounded-2xl border-2 transition-all text-left flex flex-col justify-between hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 ${bin.color}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{bin.icon}</span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-white/70">
                    Phân Loại
                  </span>
                </div>
                <div className="mt-3">
                  <h4 className="font-extrabold text-sm sm:text-base">{bin.title}</h4>
                  <p className="text-[11px] opacity-85 mt-1 leading-snug">{bin.desc}</p>
                </div>
                <div className={`mt-3.5 py-2 px-3 rounded-xl text-center font-bold text-xs shadow-xs transition-colors ${bin.btnBg}`}>
                  Bỏ vào thùng này
                </div>
              </button>
            ))}
          </div>

          {/* Educational Fact Snippet */}
          {feedback && (
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs text-slate-600 flex items-start space-x-2.5">
              <ShieldCheck className="w-4 h-4 text-lime-700 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800">Kiến thức sinh thái FPT:</strong> {feedback.fact}
              </div>
            </div>
          )}
        </div>
      )}

      {gameOver && (
        <div className="py-10 text-center max-w-md mx-auto space-y-5">
          <div className="w-18 h-18 mx-auto rounded-3xl bg-amber-100 text-amber-600 flex items-center justify-center text-3xl shadow-lg">
            🏆
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-800">Hoàn Thành Thử Thách!</h3>
            <p className="text-xs text-slate-500 mt-1">
              Bạn vừa đóng góp điểm XP quý giá cho tập thể <strong className="text-lime-800 font-bold">Lớp {profile.className}</strong>
            </p>
          </div>

          <div className="bg-gradient-to-r from-lime-50 via-emerald-50/50 to-teal-50 border border-lime-300 rounded-3xl p-5 grid grid-cols-3 gap-2 text-center">
            <div>
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Điểm XP</span>
              <span className="text-lg font-black text-amber-600">+{score}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Đúng</span>
              <span className="text-lg font-black text-lime-800 font-bold">{correctCount} món</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Giảm CO2</span>
              <span className="text-lg font-black text-teal-800">{(score * 0.05).toFixed(1)} kg</span>
            </div>
          </div>

          <div className="flex space-x-3 pt-2">
            <button
              onClick={startGame}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 hover:from-lime-600 hover:to-emerald-700 text-white font-black text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Chơi Lại Lần Nữa</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
