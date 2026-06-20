import type { Post } from "@/types";

export const initialPosts: Post[] = [
  {
    id: "post-1",
    authorId: "system",
    authorName: "Lingua小助手",
    topic: "学习打卡",
    content: "今天是世界语言日，不要忘记完成今日学习任务哦！",
    likes: 12,
    likedBy: [],
    comments: [
      { id: "c1", authorName: "小明", content: "已打卡！", createdAt: Date.now() - 3600000 },
    ],
    createdAt: Date.now() - 7200000,
  },
  {
    id: "post-2",
    authorId: "system",
    authorName: "日语爱好者",
    topic: "经验分享",
    content: "分享一个记忆平假名的小技巧：把每个假名联想成一幅画。",
    likes: 8,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 86400000,
  },
  {
    id: "post-3",
    authorId: "system",
    authorName: "韩语初学者",
    topic: "问题求助",
    content: "请问 '입니다' 和 '이에요' 到底怎么区分？",
    likes: 5,
    likedBy: [],
    comments: [
      { id: "c2", authorName: "大神", content: "有收音用 입니다，无收音用 예요/이에요。", createdAt: Date.now() - 43200000 },
    ],
    createdAt: Date.now() - 172800000,
  },
];

export const topics = ["全部", "学习打卡", "经验分享", "问题求助", "闲聊"];
