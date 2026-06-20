import { create } from "zustand";
import type {
  User,
  Progress,
  Post,
  ExerciseType,
  ExerciseResult,
  LangCode,
  Comment,
} from "@/types";
import { initialPosts } from "@/data/community";
import { getLessonById } from "@/data/courses";
import { achievements } from "@/data/achievements";

const USER_KEY = "lingua_user";
const PROGRESS_KEY = "lingua_progress";
const POSTS_KEY = "lingua_posts";
const ACHIEVEMENTS_KEY = "lingua_user_achievements";

function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

function createEmptyProgress(userId: string): Progress {
  return {
    userId,
    completedLessons: [],
    exerciseResults: [],
    weeklyMinutes: Array(7).fill(0),
    streakDays: 0,
    lastStudyDate: "",
  };
}

function updateStreak(progress: Progress): Progress {
  const today = getToday();
  if (progress.lastStudyDate === today) return progress;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().slice(0, 10);
  const newStreak = progress.lastStudyDate === yesterdayStr ? progress.streakDays + 1 : 1;
  return { ...progress, streakDays: newStreak, lastStudyDate: today };
}

function addMinutes(progress: Progress, minutes: number): Progress {
  const today = new Date().getDay();
  const index = today === 0 ? 6 : today - 1;
  const next = [...progress.weeklyMinutes];
  next[index] += minutes;
  return updateStreak({ ...progress, weeklyMinutes: next });
}

interface StoreState {
  user: User | null;
  progress: Progress | null;
  posts: Post[];
  userAchievements: string[];
  register: (username: string, email: string, password: string) => boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  completeLesson: (lessonId: string) => void;
  recordExercise: (lessonId: string, type: ExerciseType, correct: boolean) => void;
  addStudyMinutes: (minutes: number) => void;
  addPost: (topic: string, content: string) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  unlockedThisSession: string[];
  clearSessionUnlocks: () => void;
}

export const useStore = create<StoreState>((set, get) => {
  const savedUser = loadJSON<User | null>(USER_KEY, null);
  const savedProgress = savedUser
    ? loadJSON<Progress>(PROGRESS_KEY, createEmptyProgress(savedUser.id))
    : null;

  function checkAchievements(
    user: User | null,
    progress: Progress | null,
    posts: Post[],
    current: string[]
  ): string[] {
    if (!user || !progress) return [];
    const newlyUnlocked: string[] = [];
    const has = (id: string) => current.includes(id);

    const vocabCount = progress.exerciseResults.filter((r) => r.type === "vocab").length;
    const grammarCount = progress.exerciseResults.filter((r) => r.type === "grammar").length;
    const speakingCount = progress.exerciseResults.filter((r) => r.type === "speaking").length;
    const listeningCount = progress.exerciseResults.filter((r) => r.type === "listening").length;
    const userPosts = posts.filter((p) => p.authorId === user.id);
    const userPostLikes = userPosts.some((p) => p.likes >= 3);

    const completedLangs = new Set(
      progress.completedLessons
        .map((id) => getLessonById(id))
        .filter(Boolean)
        .map((l) => l!.courseId.split("-")[0] as LangCode)
    );

    const conditions: Record<string, boolean> = {
      "first-login": true,
      "first-lesson": progress.completedLessons.length >= 1,
      "vocab-master": vocabCount >= 10,
      "grammar-master": grammarCount >= 5,
      "speaking-brave": speakingCount >= 3,
      "listening-ear": listeningCount >= 3,
      "streak-3": progress.streakDays >= 3,
      "community-first": userPosts.length >= 1,
      "liked-post": userPostLikes,
      multilingual: completedLangs.size >= 3,
    };

    achievements.forEach((a) => {
      if (conditions[a.id] && !has(a.id)) {
        newlyUnlocked.push(a.id);
      }
    });
    return newlyUnlocked;
  }

  function persistAndCheck(
    partial: Partial<Pick<StoreState, "user" | "progress" | "posts" | "userAchievements">>
  ): void {
    const state = get();
    const next = { ...state, ...partial } as StoreState;
    if (partial.user !== undefined) {
      saveJSON(USER_KEY, next.user);
    }
    if (partial.progress !== undefined) {
      saveJSON(PROGRESS_KEY, next.progress);
    }
    if (partial.posts !== undefined) {
      saveJSON(POSTS_KEY, next.posts);
    }
    if (partial.userAchievements !== undefined) {
      saveJSON(ACHIEVEMENTS_KEY, next.userAchievements);
    }

    const newlyUnlocked = checkAchievements(next.user, next.progress, next.posts, next.userAchievements);
    if (newlyUnlocked.length > 0) {
      const updatedAchievements = Array.from(new Set([...next.userAchievements, ...newlyUnlocked]));
      saveJSON(ACHIEVEMENTS_KEY, updatedAchievements);
      set({
        ...partial,
        userAchievements: updatedAchievements,
        unlockedThisSession: Array.from(new Set([...next.unlockedThisSession, ...newlyUnlocked])),
      });
      return;
    }
    set(partial);
  }

  return {
    user: savedUser,
    progress: savedProgress,
    posts: loadJSON<Post[]>(POSTS_KEY, initialPosts),
    userAchievements: loadJSON<string[]>(ACHIEVEMENTS_KEY, []),
    unlockedThisSession: [],

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    register: (username, email, password) => {
      const existing = loadJSON<User | null>(USER_KEY, null);
      if (existing && existing.email === email) return false;
      const id = `u-${Date.now()}`;
      const user: User = {
        id,
        username,
        email,
        token: `token-${id}`,
        targetLangs: ["en"],
        level: "beginner",
      };
      const progress = createEmptyProgress(id);
      saveJSON(USER_KEY, user);
      saveJSON(PROGRESS_KEY, progress);
      saveJSON(ACHIEVEMENTS_KEY, []);
      set({ user, progress, userAchievements: [] });
      get().recordExercise("", "vocab", true); // trigger first-login check
      return true;
    },

    login: (email, password) => {
      const saved = loadJSON<User | null>(USER_KEY, null);
      if (!saved || saved.email !== email || password.length < 1) return false;
      const progress = loadJSON<Progress>(PROGRESS_KEY, createEmptyProgress(saved.id));
      const userAchievements = loadJSON<string[]>(ACHIEVEMENTS_KEY, []);
      set({ user: saved, progress, userAchievements });
      get().recordExercise("", "vocab", true); // trigger first-login achievement check
      return true;
    },

    logout: () => {
      saveJSON(USER_KEY, null);
      saveJSON(PROGRESS_KEY, null);
      set({ user: null, progress: null, userAchievements: [], unlockedThisSession: [] });
    },

    updateProfile: (data) => {
      const { user } = get();
      if (!user) return;
      const nextUser = { ...user, ...data };
      persistAndCheck({ user: nextUser });
    },

    completeLesson: (lessonId) => {
      const { progress } = get();
      if (!progress) return;
      const lesson = getLessonById(lessonId);
      const completed = new Set(progress.completedLessons);
      completed.add(lessonId);
      const nextProgress = addMinutes(
        { ...progress, completedLessons: Array.from(completed) },
        lesson?.duration || 5
      );
      persistAndCheck({ progress: nextProgress });
    },

    recordExercise: (lessonId, type, correct) => {
      const { progress } = get();
      if (!progress) return;
      const result: ExerciseResult = {
        exerciseId: `${type}-${lessonId}-${Date.now()}`,
        type,
        correct,
        timestamp: Date.now(),
      };
      const nextProgress = addMinutes(
        { ...progress, exerciseResults: [...progress.exerciseResults, result] },
        1
      );
      persistAndCheck({ progress: nextProgress });
    },

    addStudyMinutes: (minutes) => {
      const { progress } = get();
      if (!progress) return;
      persistAndCheck({ progress: addMinutes(progress, minutes) });
    },

    addPost: (topic, content) => {
      const { user, posts } = get();
      if (!user) return;
      const newPost: Post = {
        id: `post-${Date.now()}`,
        authorId: user.id,
        authorName: user.username,
        topic,
        content,
        likes: 0,
        likedBy: [],
        comments: [],
        createdAt: Date.now(),
      };
      persistAndCheck({ posts: [newPost, ...posts] });
    },

    likePost: (postId) => {
      const { user, posts } = get();
      if (!user) return;
      const nextPosts = posts.map((p) => {
        if (p.id !== postId) return p;
        const liked = p.likedBy.includes(user.id);
        return {
          ...p,
          likes: liked ? Math.max(0, p.likes - 1) : p.likes + 1,
          likedBy: liked ? p.likedBy.filter((id) => id !== user.id) : [...p.likedBy, user.id],
        };
      });
      persistAndCheck({ posts: nextPosts });
    },

    addComment: (postId, content) => {
      const { user, posts } = get();
      if (!user) return;
      const comment: Comment = {
        id: `c-${Date.now()}`,
        authorName: user.username,
        content,
        createdAt: Date.now(),
      };
      const nextPosts = posts.map((p) =>
        p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
      );
      persistAndCheck({ posts: nextPosts });
    },

    clearSessionUnlocks: () => set({ unlockedThisSession: [] }),
  };
});
