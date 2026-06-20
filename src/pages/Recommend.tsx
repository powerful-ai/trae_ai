import { Link } from "react-router-dom";
import { Compass, BookOpen, TrendingUp } from "lucide-react";
import Layout from "@/components/layout/Layout";
import AuthGuard from "@/components/AuthGuard";
import LanguageBadge from "@/components/LanguageBadge";
import { useStore } from "@/store/useStore";
import { courses, getLessonsByCourse } from "@/data/courses";
import type { LevelCode } from "@/types";

const levelLabel: Record<LevelCode, string> = {
  beginner: "初级",
  intermediate: "中级",
  advanced: "高级",
};

function RecommendContent() {
  const { user, progress } = useStore();
  const targetLangs = user?.targetLangs || [];
  const userLevel = user?.level || "beginner";

  const recommended = courses.filter(
    (c) => targetLangs.includes(c.lang) && (c.level === userLevel || c.level === "beginner")
  );

  const nextLesson = recommended
    .flatMap((c) => getLessonsByCourse(c.id).map((l) => ({ ...l, course: c })))
    .find((l) => !progress?.completedLessons.includes(l.id));

  const weeklyPlan = [
    { day: "周一", focus: "单词记忆", type: "vocab" },
    { day: "周二", focus: "语法练习", type: "grammar" },
    { day: "周三", focus: "口语跟读", type: "speaking" },
    { day: "周四", focus: "听力训练", type: "listening" },
    { day: "周五", focus: "复习本周课程", type: "review" },
    { day: "周六", focus: "社区交流", type: "community" },
    { day: "周日", focus: "自由学习", type: "free" },
  ];

  return (
    <section className="py-12">
      <div className="container">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-ink">个性化推荐</h1>
          <p className="mt-2 text-ink-muted">根据你的目标语言和当前水平定制的学习路径</p>
        </div>

        <div className="mb-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-mustard text-ink">
              <Compass size={24} />
            </div>
            <p className="text-sm text-ink-muted">当前等级</p>
            <p className="font-display text-2xl font-bold text-ink">{levelLabel[userLevel]}</p>
          </div>
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-sage/20 text-sage-dark">
              <BookOpen size={24} />
            </div>
            <p className="text-sm text-ink-muted">目标语言</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {targetLangs.map((lang) => (
                <LanguageBadge key={lang} lang={lang} />
              ))}
            </div>
          </div>
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
              <TrendingUp size={24} />
            </div>
            <p className="text-sm text-ink-muted">推荐课程</p>
            <p className="font-display text-2xl font-bold text-ink">{recommended.length} 门</p>
          </div>
        </div>

        {nextLesson && (
          <div className="mb-8 rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
            <h2 className="mb-4 font-display text-xl font-bold text-ink">下一步学习</h2>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-sm text-ink-muted">
                  {nextLesson.course.title} · 第 {nextLesson.order} 单元
                </p>
                <h3 className="font-display text-2xl font-bold text-ink">{nextLesson.title}</h3>
                <p className="text-ink-muted">{nextLesson.description}</p>
              </div>
              <Link
                to={`/lesson/${nextLesson.id}`}
                className="rounded-full bg-ink px-6 py-3 font-bold text-parchment-100 hover:bg-ink-light"
              >
                开始学习
              </Link>
            </div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-4 font-display text-xl font-bold text-ink">推荐课程</h2>
            <div className="space-y-4">
              {recommended.length === 0 ? (
                <div className="rounded-3xl border-2 border-dashed border-ink/10 py-16 text-center">
                  <p className="text-ink-muted">请先完善个人资料中的目标语言</p>
                </div>
              ) : (
                recommended.map((course) => {
                  const lessons = getLessonsByCourse(course.id);
                  const completed = lessons.filter((l) => progress?.completedLessons.includes(l.id)).length;
                  return (
                    <Link
                      key={course.id}
                      to={`/course/${course.id}`}
                      className="flex items-center gap-5 rounded-3xl border-2 border-ink/10 bg-parchment-100 p-5 shadow-paper transition hover:shadow-float"
                    >
                      <div
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-parchment-100"
                        style={{ backgroundColor: course.accentColor }}
                      >
                        <BookOpen size={28} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-lg font-bold text-ink">{course.title}</h3>
                          <span className="text-xs font-bold text-ink-muted">{levelLabel[course.level]}</span>
                        </div>
                        <p className="mt-1 text-sm text-ink-muted line-clamp-1">{course.description}</p>
                        <p className="mt-2 text-xs font-medium text-ink-muted">
                          {completed}/{lessons.length} 单元 · {" "}
                          {lessons.reduce((s, l) => s + l.duration, 0)} 分钟
                        </p>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          </div>

          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-ink">本周计划</h2>
            <div className="space-y-3 rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
              {weeklyPlan.map((item, idx) => (
                <div key={item.day} className="flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      idx === new Date().getDay() - 1
                        ? "bg-ink text-parchment-100"
                        : "bg-ink/5 text-ink"
                    }`}
                  >
                    {item.day.replace("周", "")}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{item.focus}</p>
                    <p className="text-xs text-ink-muted capitalize">{item.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Recommend() {
  return (
    <AuthGuard>
      <Layout>
        <RecommendContent />
      </Layout>
    </AuthGuard>
  );
}
