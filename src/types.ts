export type GradeLevel = 6 | 7 | 8 | 9;
export type Gender = 'male' | 'female' | 'other';

export interface StudentProfile {
  name: string;
  grade: GradeLevel;
  className: string;
  gender: Gender;
  avatarId: string;
  points: number;
  level: number;
  treesPlanted: number;
  co2SavedKg: number;
  badges: string[];
}

export type GameType = 'sorter' | 'patrol' | 'quiz';

export interface WasteItem {
  id: string;
  name: string;
  category: 'organic' | 'recyclable' | 'hazardous' | 'residual';
  categoryName: string;
  icon: string;
  fact: string;
}

export interface EnergyPatrolItem {
  id: string;
  title: string;
  room: string;
  wastingStateDesc: string;
  fixedStateDesc: string;
  category: 'power' | 'water' | 'aircon' | 'light';
  isWasting: boolean;
  co2Save: number; // in kg
  kwhSave: number;
  icon: string;
}

export interface QuizQuestion {
  id: string;
  grade: GradeLevel;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  funFact: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  className: string;
  grade: GradeLevel;
  gender: Gender;
  points: number;
  co2Saved: number;
  trees: number;
  avatar: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: string;
  targetAudience: string;
  promptText: string;
  description: string;
}
