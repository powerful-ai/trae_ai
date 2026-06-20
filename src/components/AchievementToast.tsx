import { useEffect, useState } from "react";
import {
  Footprints,
  Plane,
  BookOpen,
  Pencil,
  Mic,
  Headphones,
  Flame,
  MessageCircle,
  Heart,
  Globe,
  X,
  Award,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useStore } from "@/store/useStore";
import { getAchievementById } from "@/data/achievements";

const iconMap: Record<string, LucideIcon> = {
  Footprints,
  Plane,
  BookOpen,
  Pencil,
  Mic,
  Headphones,
  Flame,
  MessageCircle,
  Heart,
  Globe,
};

export default function AchievementToast() {
  const { unlockedThisSession, clearSessionUnlocks } = useStore();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (unlockedThisSession.length > 0) {
      setShow(true);
    }
  }, [unlockedThisSession]);

  if (!show || unlockedThisSession.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md rounded-3xl border-2 border-ink bg-parchment-100 p-8 text-center shadow-float">
        <button
          onClick={() => {
            setShow(false);
            clearSessionUnlocks();
          }}
          className="absolute right-4 top-4 rounded-full p-1 text-ink-muted hover:bg-ink/5"
          aria-label="关闭"
        >
          <X size={20} />
        </button>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-mustard text-ink">
          <Award size={32} />
        </div>
        <h3 className="font-display text-2xl font-bold text-ink">成就解锁！</h3>
        <p className="mt-1 text-sm text-ink-muted">你的努力正在得到认可</p>

        <div className="mt-6 space-y-3">
          {unlockedThisSession.map((id) => {
            const achievement = getAchievementById(id);
            if (!achievement) return null;
            const Icon = iconMap[achievement.icon] || Award;
            return (
              <div
                key={id}
                className="flex items-center gap-4 rounded-2xl border-2 border-ink/10 bg-parchment-50 p-4 text-left"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                  <Icon size={24} />
                </div>
                <div>
                  <p className="font-display font-bold text-ink">{achievement.title}</p>
                  <p className="text-sm text-ink-muted">{achievement.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => {
            setShow(false);
            clearSessionUnlocks();
          }}
          className="mt-6 w-full rounded-full bg-ink py-3 font-medium text-parchment-100 hover:bg-ink-light"
        >
          继续学习
        </button>
      </div>
    </div>
  );
}
