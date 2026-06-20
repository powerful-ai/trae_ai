import type { Achievement } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "first-login",
    title: "初来乍到",
    description: "完成首次登录",
    icon: "Footprints",
    condition: "login",
  },
  {
    id: "first-lesson",
    title: "踏上旅程",
    description: "完成第一个单元学习",
    icon: "Plane",
    condition: "completeLesson",
  },
  {
    id: "vocab-master",
    title: "词汇收集家",
    description: "累计完成 10 个单词记忆",
    icon: "BookOpen",
    condition: "vocab10",
  },
  {
    id: "grammar-master",
    title: "语法达人",
    description: "累计完成 5 道语法练习",
    icon: "Pencil",
    condition: "grammar5",
  },
  {
    id: "speaking-brave",
    title: "开口说",
    description: "完成 3 次口语跟读",
    icon: "Mic",
    condition: "speaking3",
  },
  {
    id: "listening-ear",
    title: "顺风耳",
    description: "完成 3 次听力训练",
    icon: "Headphones",
    condition: "listening3",
  },
  {
    id: "streak-3",
    title: "三日打卡",
    description: "连续学习 3 天",
    icon: "Flame",
    condition: "streak3",
  },
  {
    id: "community-first",
    title: "社区新人",
    description: "发布第一条帖子",
    icon: "MessageCircle",
    condition: "post1",
  },
  {
    id: "liked-post",
    title: "受欢迎",
    description: "发布的帖子获得 3 个赞",
    icon: "Heart",
    condition: "likes3",
  },
  {
    id: "multilingual",
    title: "多语探索者",
    description: "学习过 3 种不同语言的课程",
    icon: "Globe",
    condition: "lang3",
  },
];

export function getAchievementById(id: string): Achievement | undefined {
  return achievements.find((a) => a.id === id);
}
