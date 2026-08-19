import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { TREE_SPECIES, TreeSpec } from '../data/gameData';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';
import { TreePine, Droplets, Sparkles, Sprout, Wind, Award, HeartHandshake, ShieldCheck } from 'lucide-react';

interface PlantedTree {
  id: string;
  speciesId: string;
  name: string;
  stage: number;
  plantedDate: string;
  co2Saved: number;
  iconStages: string[];
  maxStage: number;
}

interface EcoGardenProps {
  profile: StudentProfile;
  onSpendPoints: (pointsCost: number, treesAdded: number, co2Yearly: number) => void;
}

export const EcoGarden: React.FC<EcoGardenProps> = ({
  profile,
  onSpendPoints
}) => {
  const [plantedTrees, setPlantedTrees] = useState<PlantedTree[]>([
    {
      id: 'pt-1',
      speciesId: 't1',
      name: 'Cây Bàng Sân Trường 6A',
      stage: 4,
      plantedDate: 'Hôm nay',
      co2Saved: 22,
      iconStages: ['🌱', '🌿', '🪴', '🌳'],
      maxStage: 4
    },
    {
      id: 'pt-2',
      speciesId: 't3',
      name: 'Vườn Rau Thủy Canh STEM FPT',
      stage: 3,
      plantedDate: 'Hôm qua',
      co2Saved: 10,
      iconStages: ['🌱', '🥬', '🥗'],
      maxStage: 3
    }
  ]);

  const [selectedSpecies, setSelectedSpecies] = useState<TreeSpec>(TREE_SPECIES[0]);

  const handlePlantTree = (spec: TreeSpec) => {
    if (profile.points < spec.costPoints) {
      sounds.playWrong();
      return;
    }

    sounds.playLevelUp();
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });

    const newTree: PlantedTree = {
      id: `pt-${Date.now()}`,
      speciesId: spec.id,
      name: `${spec.name} (${profile.className})`,
      stage: 1,
      plantedDate: 'Vừa trồng',
      co2Saved: spec.co2AbsorbYearKg,
      iconStages: spec.iconStages,
      maxStage: spec.stageMax
    };

    setPlantedTrees((prev) => [newTree, ...prev]);
    onSpendPoints(spec.costPoints, 1, spec.co2AbsorbYearKg);
  };

  const handleWaterTree = (treeId: string) => {
    const cost = 50;
    if (profile.points < cost) {
      sounds.playWrong();
      return;
    }

    setPlantedTrees((prev) =>
      prev.map((t) => {
        if (t.id === treeId && t.stage < t.maxStage) {
          sounds.playCorrect();
          onSpendPoints(cost, 0, 5);
          return { ...t, stage: t.stage + 1 };
        }
        return t;
      })
    );
  };

  const totalGardenCO2 = plantedTrees.reduce((acc, t) => acc + (t.stage / t.maxStage) * t.co2Saved, 0);

  return (
    <div className="space-y-6">
      {/* Top Banner in Banana Leaf Green */}
      <div className="bg-gradient-to-r from-lime-600 via-emerald-700 to-teal-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border-2 border-lime-300/40">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3 border border-white/20">
            <Sprout className="w-3.5 h-3.5 text-lime-200" />
            <span>Khu Vườn Sinh Thái Lớp {profile.className} • TH, THCS &amp; THPT FPT Hậu Giang</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            Trồng Rừng Ảo - Giảm Rác &amp; CO2 Thật
          </h2>
          <p className="text-xs sm:text-sm text-lime-50 mt-2 leading-relaxed font-medium">
            Dùng điểm XP kiếm được từ các trò chơi môi trường để ươm mầm các loài cây bản địa. Mỗi cây xanh trong vườn của học sinh <strong className="text-lime-200 underline decoration-lime-300 font-bold">Khối {profile.grade}</strong> là một cam kết bảo vệ môi trường!
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-bold">
            <div className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center space-x-2 border border-white/20">
              <TreePine className="w-4 h-4 text-lime-200" />
              <span>{plantedTrees.length} Cây trong Vườn</span>
            </div>
            <div className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center space-x-2 border border-white/20">
              <Wind className="w-4 h-4 text-teal-200" />
              <span>Hấp thụ ~{totalGardenCO2.toFixed(0)} kg CO2/năm</span>
            </div>
            <div className="bg-gradient-to-r from-lime-400 via-lime-300 to-emerald-300 text-lime-950 px-4 py-2 rounded-2xl flex items-center space-x-2 shadow-lg shadow-emerald-950/20 font-black">
              <Sparkles className="w-4 h-4 text-lime-950" />
              <span>Ví của bạn: {profile.points} XP</span>
            </div>
          </div>
        </div>

        {/* Decorative background shape */}
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-lime-400/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Nursery Tree Catalog */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-lime-200/80 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Sprout className="w-5 h-5 text-lime-700" />
            <h3 className="text-lg font-black text-slate-800">Vườn Ươm Cây Giống FPT</h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">Chọn cây để ươm trồng</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TREE_SPECIES.map((spec) => {
            const canAfford = profile.points >= spec.costPoints;
            const isSelected = selectedSpecies.id === spec.id;

            return (
              <div
                key={spec.id}
                onClick={() => { sounds.playClick(); setSelectedSpecies(spec); }}
                className={`p-4.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-lime-500 bg-lime-50/80 shadow-md ring-2 ring-lime-300'
                    : 'border-slate-200 hover:border-lime-300 bg-slate-50/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{spec.iconStages[spec.iconStages.length - 1]}</span>
                    <span className="text-xs font-black text-white bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 px-2.5 py-0.5 rounded-lg shadow-xs flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 fill-lime-200 text-lime-200" />
                      <span>{spec.costPoints} XP</span>
                    </span>
                  </div>
                  <h4 className="font-black text-slate-800 text-sm mt-2">{spec.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{spec.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-lime-900 font-bold">
                    🌿 +{spec.co2AbsorbYearKg}kg CO2/năm
                  </span>
                  <button
                    disabled={!canAfford}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlantTree(spec);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                      canAfford
                        ? 'bg-gradient-to-r from-lime-500 via-lime-600 to-emerald-600 hover:from-lime-600 hover:to-emerald-700 text-white shadow-xs'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {canAfford ? 'Trồng Ngay' : 'Thiếu XP'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Garden Grid */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-lime-200/80 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <TreePine className="w-5 h-5 text-teal-600" />
            <h3 className="text-lg font-black text-slate-800">
              Vườn Cây Hiện Tại Của Lớp {profile.className} ({plantedTrees.length} cây)
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">Tưới nước (50 XP) để cây lớn nhanh</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {plantedTrees.map((tree) => {
            const isFullGrown = tree.stage >= tree.maxStage;
            const currentIcon = tree.iconStages[tree.stage - 1] || '🌳';
            const progressPct = Math.round((tree.stage / tree.maxStage) * 100);

            return (
              <div
                key={tree.id}
                className="bg-gradient-to-b from-slate-50 to-lime-50/40 rounded-2xl p-5 border border-lime-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{currentIcon}</span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600">
                      Giai đoạn {tree.stage}/{tree.maxStage}
                    </span>
                  </div>

                  <h4 className="font-extrabold text-slate-800 text-sm mt-3">{tree.name}</h4>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between text-[11px] font-bold text-slate-500">
                      <span>Độ trưởng thành</span>
                      <span>{progressPct}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-lime-500 rounded-full transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-teal-800">
                    🌱 ~{((tree.stage / tree.maxStage) * tree.co2Saved).toFixed(0)} kg CO2
                  </span>

                  {!isFullGrown ? (
                    <button
                      onClick={() => handleWaterTree(tree.id)}
                      className="flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-black bg-sky-500 hover:bg-sky-600 text-white shadow-xs transition-all"
                    >
                      <Droplets className="w-3.5 h-3.5" />
                      <span>Tưới Nước (50 XP)</span>
                    </button>
                  ) : (
                    <span className="text-xs font-extrabold text-lime-800 flex items-center space-x-1">
                      <ShieldCheck className="w-4 h-4 text-lime-600" />
                      <span>Đã Trưởng Thành</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
