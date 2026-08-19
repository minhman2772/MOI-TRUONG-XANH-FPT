import React, { useState } from 'react';
import { GradeLevel, StudentProfile, QuizQuestion } from '../types';
import { GRADE_QUIZZES } from '../data/gameData';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';
import { HelpCircle, CheckCircle, XCircle, Award, RotateCcw, Lightbulb, ChevronRight, BookOpen } from 'lucide-react';

interface GreenQuizGameProps {
  profile: StudentProfile;
  onAddScore: (points: number, co2: number) => void;
}

export const GreenQuizGame: React.FC<GreenQuizGameProps> = ({
  profile,
  onAddScore
}) => {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(profile.grade);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions: QuizQuestion[] = GRADE_QUIZZES[selectedGrade] || GRADE_QUIZZES[6];
  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (hasAnswered || isFinished) return;
    setSelectedOption(idx);
    setHasAnswered(true);

    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) {
      sounds.playCorrect();
      setScore((s) => s + 30);
      setCorrectAnswers((c) => c + 1);
    } else {
      sounds.playWrong();
    }
  };

  const handleNext = () => {
    sounds.playClick();
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      setIsFinished(true);
      sounds.playLevelUp();
      confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
      const co2Gained = (score * 0.04);
      onAddScore(score, co2Gained);
    }
  };

  const restartQuiz = (gradeToUse = selectedGrade) => {
    sounds.playAction();
    setSelectedGrade(gradeToUse);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setScore(0);
    setCorrectAnswers(0);
    setIsFinished(false);
  };

  const getGradeLabel = (g: GradeLevel) => {
    switch (g) {
      case 6: return 'Khối 6: Phân loại & Rác thải';
      case 7: return 'Khối 7: Nguồn nước & Rừng';
      case 8: return 'Khối 8: Năng lượng sạch';
      case 9: return 'Khối 9: Net Zero 2050';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-lime-200/80 shadow-md">
      {/* Top bar & Grade selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🧠</span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800">
              Đấu Trí Xanh - Green Quiz FPT
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Bộ câu hỏi khoa học môi trường thiết kế chuẩn chương trình THCS
          </p>
        </div>

        {/* Grade switch pills */}
        <div className="flex items-center space-x-1.5 bg-lime-50/80 p-1.5 rounded-2xl border border-lime-200">
          {([6, 7, 8, 9] as GradeLevel[]).map((g) => (
            <button
              key={g}
              onClick={() => restartQuiz(g)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                selectedGrade === g
                  ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white shadow-md shadow-lime-600/20'
                  : 'text-slate-600 hover:text-lime-800 hover:bg-white'
              }`}
            >
              Khối {g}
            </button>
          ))}
        </div>
      </div>

      {!isFinished && currentQuestion && (
        <div className="mt-6 space-y-6">
          {/* Progress row */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span className="flex items-center space-x-1.5 text-lime-900 bg-lime-50 px-3 py-1 rounded-full border border-lime-300">
              <BookOpen className="w-3.5 h-3.5 text-lime-700" />
              <span>{getGradeLabel(selectedGrade)}</span>
            </span>

            <div className="flex items-center space-x-3">
              <span className="font-bold text-slate-600">Câu {currentIndex + 1} / {questions.length}</span>
              <span className="bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white px-3 py-0.5 rounded-lg font-black shadow-xs">
                +{score} XP
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-lime-400 via-lime-500 to-emerald-600 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* Question Card */}
          <div className="bg-slate-50/80 rounded-3xl p-6 sm:p-7 border-2 border-lime-200">
            <div className="flex items-start space-x-3">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-lime-500 to-emerald-600 text-white flex items-center justify-center font-black shrink-0 text-xs shadow-xs">
                Q{currentIndex + 1}
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-800 leading-snug">
                {currentQuestion.question}
              </h3>
            </div>

            {/* 4 Options */}
            <div className="mt-5 space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;

                let optClass = 'bg-white border-slate-200 hover:border-lime-400 text-slate-700 hover:bg-lime-50/30';

                if (hasAnswered) {
                  if (isCorrect) {
                    optClass = 'bg-lime-100 border-lime-500 text-lime-950 font-bold shadow-xs';
                  } else if (isSelected && !isCorrect) {
                    optClass = 'bg-rose-100 border-rose-500 text-rose-950 font-bold';
                  } else {
                    optClass = 'bg-white/60 border-slate-200 opacity-60 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-4 rounded-2xl border-2 text-left text-xs sm:text-sm font-semibold transition-all flex items-center justify-between ${optClass}`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="w-6 h-6 rounded-lg bg-lime-100 text-lime-900 border border-lime-300 flex items-center justify-center text-xs font-black shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </div>

                    {hasAnswered && isCorrect && (
                      <CheckCircle className="w-5 h-5 text-lime-700 shrink-0 ml-2" />
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation & Fun Fact on Answer */}
            {hasAnswered && (
              <div className="mt-5 p-4 rounded-2xl bg-lime-50 border border-lime-300 text-xs space-y-2 animate-fadeIn">
                <div className="flex items-start space-x-2 text-lime-950 font-medium">
                  <Lightbulb className="w-4 h-4 text-lime-700 shrink-0 mt-0.5" />
                  <div>
                    <strong>Giải thích chi tiết:</strong> {currentQuestion.explanation}
                  </div>
                </div>
                {currentQuestion.funFact && (
                  <div className="text-lime-900 bg-white/80 p-2.5 rounded-xl border border-lime-200 text-[11px]">
                    🌟 <strong>Fun Fact THCS:</strong> {currentQuestion.funFact}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Next Button */}
          {hasAnswered && (
            <div className="flex justify-end">
              <button
                onClick={handleNext}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 hover:from-lime-600 hover:to-emerald-700 text-white font-extrabold text-xs shadow-md shadow-lime-600/25 transition-all flex items-center space-x-2"
              >
                <span>{currentIndex + 1 < questions.length ? 'Câu Tiếp Theo' : 'Xem Kết Quả'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {isFinished && (
        <div className="py-10 text-center max-w-md mx-auto space-y-5">
          <div className="w-18 h-18 mx-auto rounded-3xl bg-lime-100 text-lime-800 flex items-center justify-center text-3xl shadow-lg border border-lime-300">
            🎓
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-800">Hoàn Thành Đấu Trí Xanh!</h3>
            <p className="text-xs text-slate-500 mt-1">
              Bạn đã thể hiện sự am hiểu môi trường xuất sắc của học sinh <strong className="text-lime-800 font-bold">Khối {selectedGrade}</strong>
            </p>
          </div>

          <div className="bg-gradient-to-r from-lime-50 via-emerald-50/50 to-teal-50 border border-lime-300 rounded-3xl p-5 grid grid-cols-3 gap-2 text-center">
            <div>
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Điểm XP</span>
              <span className="text-lg font-black text-amber-600">+{score}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Đúng</span>
              <span className="text-lg font-black text-lime-800 font-bold">{correctAnswers} / {questions.length}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Giảm CO2</span>
              <span className="text-lg font-black text-teal-800">{(score * 0.04).toFixed(1)} kg</span>
            </div>
          </div>

          <div className="flex space-x-3 pt-2">
            <button
              onClick={() => restartQuiz(selectedGrade)}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 hover:from-lime-600 hover:to-emerald-700 text-white font-black text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm Lại Bộ Đề</span>
            </button>
            <button
              onClick={() => restartQuiz(((selectedGrade % 4) + 1) as GradeLevel)}
              className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs shadow-md transition-all"
            >
              Thử Khối Khác
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
