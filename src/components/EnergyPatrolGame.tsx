import React, { useState } from 'react';
import { EnergyPatrolItem, StudentProfile } from '../types';
import { ENERGY_PATROL_ITEMS } from '../data/gameData';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';
import { ShieldAlert, CheckCircle2, RotateCcw, Zap, Droplets, Wind, Sparkles, Building2 } from 'lucide-react';

interface EnergyPatrolGameProps {
  profile: StudentProfile;
  onAddScore: (points: number, co2: number) => void;
}

export const EnergyPatrolGame: React.FC<EnergyPatrolGameProps> = ({
  profile,
  onAddScore
}) => {
  const [items, setItems] = useState<EnergyPatrolItem[]>(ENERGY_PATROL_ITEMS);
  const [activeFilter, setActiveFilter] = useState<'all' | 'water' | 'aircon' | 'light' | 'power'>('all');
  const [inspectedCount, setInspectedCount] = useState(0);

  const toggleItemFix = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextState = !item.isWasting;
          if (nextState === false) {
            // Student fixed an energy issue!
            sounds.playCorrect();
            const pointsGained = 40;
            onAddScore(pointsGained, item.co2Save);
            setInspectedCount((c) => c + 1);

            // Check if all are fixed
            const allFixed = prev.every((i) => (i.id === id ? false : !i.isWasting));
            if (allFixed) {
              sounds.playLevelUp();
              confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
            }
          } else {
            sounds.playAction();
          }
          return { ...item, isWasting: nextState };
        }
        return item;
      })
    );
  };

  const resetPatrol = () => {
    sounds.playAction();
    setItems(ENERGY_PATROL_ITEMS);
    setInspectedCount(0);
  };

  const fixedItems = items.filter((i) => !i.isWasting);
  const totalCo2Saved = fixedItems.reduce((acc, curr) => acc + curr.co2Save, 0);
  const totalKwhSaved = fixedItems.reduce((acc, curr) => acc + curr.kwhSave, 0);

  const filteredItems = activeFilter === 'all'
    ? items
    : items.filter((i) => i.category === activeFilter);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-lime-200/80 shadow-md">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-2xl">⚡</span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800">
              Biệt Đội Tuần Tra Năng Lượng FPT
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Phát hiện và tắt các nguồn lãng phí điện nước trong khuôn viên trường của <strong className="text-lime-800 font-bold">Khối {profile.grade}</strong>
          </p>
        </div>

        <button
          onClick={resetPatrol}
          className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Đặt Lại Phòng</span>
        </button>
      </div>

      {/* Live Campus Impact Meters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
        <div className="bg-lime-50/90 border border-lime-300 rounded-2xl p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-lime-900 font-bold">Điểm Cứu Nguy</span>
            <Sparkles className="w-4 h-4 text-lime-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-lime-950 mt-1">
            {fixedItems.length} / {items.length}
          </div>
          <span className="text-[10px] text-lime-800 font-medium">Vị trí đã khắc phục</span>
        </div>

        <div className="bg-amber-50/80 border border-amber-200/90 rounded-2xl p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-amber-800 font-bold">Tiết Kiệm Điện</span>
            <Zap className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-amber-900 mt-1">
            {totalKwhSaved.toFixed(1)} <span className="text-xs font-bold">kWh</span>
          </div>
          <span className="text-[10px] text-amber-700 font-medium">Giảm tải lưới điện trường</span>
        </div>

        <div className="bg-teal-50/80 border border-teal-200/90 rounded-2xl p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-teal-800 font-bold">Cắt Giảm CO2</span>
            <Wind className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-teal-900 mt-1">
            {totalCo2Saved.toFixed(1)} <span className="text-xs font-bold">kg</span>
          </div>
          <span className="text-[10px] text-teal-700 font-medium">Đóng góp mục tiêu Net-Zero</span>
        </div>

        <div className="bg-sky-50/80 border border-sky-200/90 rounded-2xl p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-sky-800 font-bold">Nước Giữ Lại</span>
            <Droplets className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-sky-900 mt-1">
            {(fixedItems.filter((i) => i.category === 'water').length * 45)} <span className="text-xs font-bold">Lít</span>
          </div>
          <span className="text-[10px] text-sky-700 font-medium">Tránh thất thoát nước sạch</span>
        </div>
      </div>

      {/* Category filter tabs */}
      <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 mb-4 scrollbar-none">
        {[
          { id: 'all', label: 'Tất Cả Khu Vực' },
          { id: 'power', label: '⚡ Thiết Bị Điện' },
          { id: 'aircon', label: '❄️ Điều Hòa 26°C' },
          { id: 'water', label: '🚰 Nước Sạch' },
          { id: 'light', label: '💡 Chiếu Sáng' }
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => {
              sounds.playClick();
              setActiveFilter(f.id as typeof activeFilter);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all border ${
              activeFilter === f.id
                ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 text-white border-lime-600 shadow-xs'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-lime-50 hover:border-lime-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Energy Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`rounded-2xl p-5 border-2 transition-all relative overflow-hidden ${
              item.isWasting
                ? 'bg-rose-50/40 border-rose-200 hover:border-rose-300'
                : 'bg-lime-50/60 border-lime-300 shadow-xs'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-3xl p-2 rounded-xl bg-white shadow-xs border border-slate-100">
                  {item.icon}
                </span>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[11px] font-bold text-slate-500">{item.room}</span>
                  </div>
                  <h4 className="font-extrabold text-slate-800 text-sm sm:text-base mt-0.5">
                    {item.title}
                  </h4>
                </div>
              </div>

              <span
                className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase ${
                  item.isWasting
                    ? 'bg-rose-100 text-rose-700 border border-rose-200 flex items-center space-x-1'
                    : 'bg-lime-100 text-lime-900 border border-lime-300 flex items-center space-x-1'
                }`}
              >
                {item.isWasting ? (
                  <>
                    <ShieldAlert className="w-3 h-3 text-rose-600" />
                    <span>Lãng Phí</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3 h-3 text-lime-700" />
                    <span>Chuẩn Xanh</span>
                  </>
                )}
              </span>
            </div>

            <div className="mt-3.5 text-xs text-slate-600 leading-relaxed bg-white/70 rounded-xl p-3 border border-slate-100">
              {item.isWasting ? (
                <p className="text-rose-900 font-medium">⚠️ {item.wastingStateDesc}</p>
              ) : (
                <p className="text-lime-950 font-medium">✅ {item.fixedStateDesc}</p>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center space-x-3 text-[11px] font-bold text-slate-500">
                <span>+40 XP</span>
                <span>• Giảm {item.co2Save}kg CO2</span>
                <span>• Tiết kiệm {item.kwhSave}kWh</span>
              </div>

              <button
                onClick={() => toggleItemFix(item.id)}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all shadow-xs ${
                  item.isWasting
                    ? 'bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-700 hover:to-orange-700 text-white animate-pulse'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {item.isWasting ? '🛠️ Khắc Phục Ngay (+40 XP)' : 'Đã Tiết Kiệm'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
