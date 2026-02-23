export type Category = "Talk" | "Deep Dive" | "Dare" | "Touch" | "Wild" | "Photo";
export type Level = "Soft" | "Medium" | "Spicy" | "Explicit";
export type Theme = "holiday" | "winter" | "spring" | "summer" | "fall" | "anniversary" | "general";
export type Mood = "happy" | "romantic" | "excited" | "thoughtful" | "grateful" | "playful";

export interface Card {
  id: number;
  category: Category;
  level: Level;
  prompt: string;
  theme: Theme;
  isCustom?: boolean;
}

export interface GameStats {
  totalCardsPlayed: number;
  sessionCards: number;
  favoriteCategory: Category | null;
  timerUsage: number;
  customCardsCreated: number;
  photosChallengesCompleted: number;
  deepDiveCompleted: number;
  spicyCompleted: number;
  sessionsPlayed: number;
  journalEntries: number;
  challengesCompleted: number;
  timelineEvents: number;
  meditationSessions: number;
  gamesPlayed: number;
  goalsCompleted: number;
  bucketListItems: number;
  intimacyScore: number;
}

export interface JournalEntry {
  id: number;
  title: string;
  content: string;
  mood: Mood;
  createdAt?: string;
}

export interface TimelineEvent {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  createdAt?: string;
}

export interface CoupleNames {
  partner1: string;
  partner2: string;
}

export interface RelationshipGoal {
  id: number;
  title: string;
  description: string;
  deadline: string;
  category: string;
  completed: boolean;
  createdAt: string;
  progress: number;
}

export interface BucketListItem {
  id: number;
  title: string;
  description: string;
  category: string;
  priority: "low" | "medium" | "high";
  completed: boolean;
  createdAt: string;
}

export interface IntimacyEntry {
  id: number;
  type: "emotional" | "physical" | "intellectual" | "spiritual";
  rating: number;
  notes: string;
  date: string;
  createdAt?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: string;
}

export interface MeditationExercise {
  id: number;
  title: string;
  description: string;
  duration: string;
  icon: string;
}
