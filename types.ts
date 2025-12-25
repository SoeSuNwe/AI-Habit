
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Habit {
  id: string;
  name: string;
  category: string;
  difficulty: Difficulty;
  description: string;
  streak: number;
  completedDays: string[]; // ISO Strings for dates (YYYY-MM-DD)
  durations: Record<string, number>; // Date string -> total seconds spent
}

export interface UserStats {
  totalPoints: number;
  level: number;
  lastInsightUpdate: string;
}

export interface GeminiInsight {
  analysis: string;
  recommendations: string[];
  encouragement: string;
}
