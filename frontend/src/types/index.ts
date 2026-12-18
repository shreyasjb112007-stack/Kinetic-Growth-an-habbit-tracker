// Shared TypeScript types matching the API contract

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface Habit {
  id: string;
  userId: string;
  name: string;
  category: string;
  icon: string;
  color: string;
  frequency: 'daily' | 'weekly';
  reminderTime: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
  completedAt: string | null;
}

export interface TodayHabit extends Omit<Habit, 'userId' | 'isActive' | 'createdAt'> {
  completedToday: boolean;
  completedAt: string | null;
  currentStreak: number;
}

export interface DayOverview {
  day: string;
  date: string;
  completed: number;
  total: number;
}

export interface DashboardSummary {
  greeting: string;
  todayDate: string;
  weeklyPercent: number;
  overallStreak: number;
  todayHabits: TodayHabit[];
  weeklyOverview: DayOverview[];
}

export interface HabitStats {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  weeklyCompletion: number;
  last30Days: { date: string; completed: boolean }[];
}

export interface Recommendation {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  color: string;
  estimatedTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface RecommendationsResponse {
  categories: string[];
  habits: Recommendation[];
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type Theme = 'light' | 'dark';

export type MomentType = 'streak_milestone' | 'weekly_recap' | 'personal_best';

export interface ShareableMoment {
  id: string;
  userId: string;
  habitId: string | null;
  habitName: string | null;
  type: MomentType;
  value: number;
  imageData: string | null;
  createdAt: string;
  user?: { name: string };
}

/** Returned inside the log response when a milestone is hit */
export interface MilestoneTrigger {
  momentId: string;
  streak: number;
  habitName: string;
}
