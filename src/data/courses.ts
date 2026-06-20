import type { Course, Lesson } from "@/types";

export const courses: Course[] = [
  {
    id: "en-beginner",
    lang: "en",
    title: "English Basics",
    titleLocal: "英语基础入门",
    level: "beginner",
    description: "从字母、发音到日常问候，打下扎实的英语基础。",
    unitCount: 3,
    accentColor: "#81B29A",
  },
  {
    id: "en-intermediate",
    lang: "en",
    title: "Daily English",
    titleLocal: "日常英语进阶",
    level: "intermediate",
    description: "覆盖购物、旅行、职场等场景，提升实际交流能力。",
    unitCount: 3,
    accentColor: "#E07A5F",
  },
  {
    id: "ja-beginner",
    lang: "ja",
    title: "Japanese Basics",
    titleLocal: "日语基础入门",
    level: "beginner",
    description: "学习平假名、基础寒暄与简单句型，开启日语之旅。",
    unitCount: 3,
    accentColor: "#F2CC8F",
  },
  {
    id: "ja-intermediate",
    lang: "ja",
    title: "Daily Japanese",
    titleLocal: "日常日语进阶",
    level: "intermediate",
    description: "深入动词变形、敬语与场景对话，提升日语表达力。",
    unitCount: 3,
    accentColor: "#E07A5F",
  },
  {
    id: "ko-beginner",
    lang: "ko",
    title: "Korean Basics",
    titleLocal: "韩语基础入门",
    level: "beginner",
    description: "掌握韩文字母与基础发音规则，学会日常问候。",
    unitCount: 3,
    accentColor: "#81B29A",
  },
  {
    id: "ko-intermediate",
    lang: "ko",
    title: "Daily Korean",
    titleLocal: "日常韩语进阶",
    level: "intermediate",
    description: "学习常用语法、情景对话与礼貌表达，轻松应对生活场景。",
    unitCount: 3,
    accentColor: "#F2CC8F",
  },
];

export const lessons: Lesson[] = [
  // English beginner
  {
    id: "en-beginner-1",
    courseId: "en-beginner",
    order: 1,
    title: "Greetings",
    titleLocal: "问候语",
    duration: 10,
    description: "学习最基本的英语问候与自我介绍。",
  },
  {
    id: "en-beginner-2",
    courseId: "en-beginner",
    order: 2,
    title: "Numbers & Colors",
    titleLocal: "数字与颜色",
    duration: 12,
    description: "掌握 1-20 数字与常见颜色表达。",
  },
  {
    id: "en-beginner-3",
    courseId: "en-beginner",
    order: 3,
    title: "Daily Objects",
    titleLocal: "日常物品",
    duration: 15,
    description: "认识身边常见物品的名称与简单描述。",
  },
  // English intermediate
  {
    id: "en-intermediate-1",
    courseId: "en-intermediate",
    order: 1,
    title: "At the Cafe",
    titleLocal: "在咖啡馆",
    duration: 18,
    description: "学习点单、询问推荐与表达口味偏好。",
  },
  {
    id: "en-intermediate-2",
    courseId: "en-intermediate",
    order: 2,
    title: "Travel Plans",
    titleLocal: "旅行计划",
    duration: 20,
    description: "练习预订交通、询问路线与描述行程。",
  },
  {
    id: "en-intermediate-3",
    courseId: "en-intermediate",
    order: 3,
    title: "Workplace Chat",
    titleLocal: "职场闲聊",
    duration: 22,
    description: "掌握会议邀请、进度汇报与邮件常用表达。",
  },
  // Japanese beginner
  {
    id: "ja-beginner-1",
    courseId: "ja-beginner",
    order: 1,
    title: "Hiragana & Greetings",
    titleLocal: "平假名与问候",
    duration: 14,
    description: "学习平假名发音与基础寒暄用语。",
  },
  {
    id: "ja-beginner-2",
    courseId: "ja-beginner",
    order: 2,
    title: "Self Introduction",
    titleLocal: "自我介绍",
    duration: 16,
    description: "用简单的日语进行自我介绍。",
  },
  {
    id: "ja-beginner-3",
    courseId: "ja-beginner",
    order: 3,
    title: "Numbers & Time",
    titleLocal: "数字与时间",
    duration: 18,
    description: "掌握日语数字、星期与时间表达。",
  },
  // Japanese intermediate
  {
    id: "ja-intermediate-1",
    courseId: "ja-intermediate",
    order: 1,
    title: "Restaurant Japanese",
    titleLocal: "餐厅日语",
    duration: 20,
    description: "学习点餐、询问推荐与结账的常用表达。",
  },
  {
    id: "ja-intermediate-2",
    courseId: "ja-intermediate",
    order: 2,
    title: "Shopping in Japan",
    titleLocal: "日本购物",
    duration: 22,
    description: "掌握尺寸、价格询问与免税流程用语。",
  },
  {
    id: "ja-intermediate-3",
    courseId: "ja-intermediate",
    order: 3,
    title: "Polite Requests",
    titleLocal: "礼貌请求",
    duration: 24,
    description: "学习敬语表达与礼貌请求方式。",
  },
  // Korean beginner
  {
    id: "ko-beginner-1",
    courseId: "ko-beginner",
    order: 1,
    title: "Hangul & Greetings",
    titleLocal: "韩文字母与问候",
    duration: 12,
    description: "学习韩文字母发音与基础问候语。",
  },
  {
    id: "ko-beginner-2",
    courseId: "ko-beginner",
    order: 2,
    title: "Self Introduction",
    titleLocal: "自我介绍",
    duration: 15,
    description: "用简单的韩语介绍自己的名字与国籍。",
  },
  {
    id: "ko-beginner-3",
    courseId: "ko-beginner",
    order: 3,
    title: "Numbers & Days",
    titleLocal: "数字与星期",
    duration: 16,
    description: "掌握韩语数字、星期与日期表达。",
  },
  // Korean intermediate
  {
    id: "ko-intermediate-1",
    courseId: "ko-intermediate",
    order: 1,
    title: "Cafe Korean",
    titleLocal: "咖啡馆韩语",
    duration: 18,
    description: "学习点咖啡、询问口味与结账的常用语。",
  },
  {
    id: "ko-intermediate-2",
    courseId: "ko-intermediate",
    order: 2,
    title: "Asking Directions",
    titleLocal: "问路",
    duration: 20,
    description: "练习问路、指路交通工具相关表达。",
  },
  {
    id: "ko-intermediate-3",
    courseId: "ko-intermediate",
    order: 3,
    title: "Making Appointments",
    titleLocal: "预约安排",
    duration: 22,
    description: "学习电话预约、时间与地点约定的表达。",
  },
];

export function getCourseById(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function getLessonsByCourse(courseId: string): Lesson[] {
  return lessons.filter((l) => l.courseId === courseId).sort((a, b) => a.order - b.order);
}

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}
