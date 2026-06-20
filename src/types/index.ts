export type LangCode = "en" | "ja" | "ko";
export type LevelCode = "beginner" | "intermediate" | "advanced";
export type ExerciseType = "vocab" | "grammar" | "speaking" | "listening";

export interface User {
  id: string;
  username: string;
  email: string;
  token: string;
  targetLangs: LangCode[];
  level: LevelCode;
}

export interface Course {
  id: string;
  lang: LangCode;
  title: string;
  titleLocal: string;
  level: LevelCode;
  description: string;
  unitCount: number;
  accentColor: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  order: number;
  title: string;
  titleLocal: string;
  duration: number;
  description: string;
}

export interface VocabItem {
  id: string;
  lessonId: string;
  word: string;
  reading?: string;
  meaning: string;
  example: string;
  exampleTranslation: string;
}

export interface GrammarItem {
  id: string;
  lessonId: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface SpeakingItem {
  id: string;
  lessonId: string;
  sentence: string;
  sentenceLocal: string;
  hint: string;
}

export interface ListeningItem {
  id: string;
  lessonId: string;
  sentence: string;
  sentenceLocal: string;
  speed: number;
}

export interface ExerciseResult {
  exerciseId: string;
  type: ExerciseType;
  correct: boolean;
  timestamp: number;
}

export interface Progress {
  userId: string;
  completedLessons: string[];
  exerciseResults: ExerciseResult[];
  weeklyMinutes: number[];
  streakDays: number;
  lastStudyDate: string;
}

export interface Comment {
  id: string;
  authorName: string;
  content: string;
  createdAt: number;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  topic: string;
  content: string;
  likes: number;
  likedBy: string[];
  comments: Comment[];
  createdAt: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: string;
}

export interface UserAchievement {
  userId: string;
  achievementId: string;
  unlockedAt: number;
}
