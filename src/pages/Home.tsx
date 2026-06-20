import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Headphones, Mic, Pencil, Sparkles } from "lucide-react";
import { useStore } from "@/store/useStore";
import Layout from "@/components/layout/Layout";
import ProgressRing from "@/components/ProgressRing";
import LanguageBadge from "@/components/LanguageBadge";
import { courses } from "@/data/courses";
import type { LangCode } from "@/types";

const langMeta: Record<LangCode, { greeting: string; color: string }> = {
  en: { greeting: "Hello, explorer!", color: "bg-sage" },
  ja: { greeting: "こんにちは、冒険者！", color: "bg-terracotta" },
  ko: { greeting: "안녕하세요, 탐험가!", color: "bg-mustard" },
};

export default function Home() {
  const { user, progress } = useStore();

  const completedCount = progress?.completedLessons.length || 0;
  const totalLessons = courses.reduce((sum, c) => sum + c.unitCount, 0);
  const overallProgress = totalLessons ? (completedCount / totalLessons) * 100 : 0;
  const streak = progress?.streakDays || 0;

  const featuredLangs: LangCode[] = user?.targetLangs || ["en", "ja", "ko"];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-ink/10 py-20 lg:py-28">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-ink/10 bg-parchment-100 px-4 py-2 text-sm font-medium text-ink animate-fade-up">
              <Sparkles size={16} className="text-terracotta" />
              沉浸式多语种学习平台
            </div>
            <h1 className="font-display text-5xl font-extrabold leading-tight text-ink lg:text-7xl animate-fade-up delay-100">
              每一种语言，<br />
              都是一段新旅程。
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-ink-muted animate-fade-up delay-200">
              英语、日语、韩语分级课程，配合单词、语法、口语、听力互动练习，让学习像旅行一样有趣。
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4 animate-fade-up delay-300">
              {user ? (
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-display font-bold text-parchment-100 shadow-paper hover:shadow-float"
                >
                  继续学习 <ArrowRight size={18} />
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-display font-bold text-parchment-100 shadow-paper hover:shadow-float"
                  >
                    开始学习 <ArrowRight size={18} />
                  </Link>
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-8 py-4 font-display font-bold text-ink hover:bg-ink hover:text-parchment-100"
                  >
                    浏览课程
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 装饰图形 */}
        <div className="absolute -left-16 top-20 h-40 w-40 rounded-full bg-mustard/30 blur-2xl" />
        <div className="absolute -right-16 bottom-10 h-48 w-48 rounded-full bg-sage/20 blur-3xl" />
      </section>

      {/* 学习概览 */}
      {user && progress && (
        <section className="py-12">
          <div className="container">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
                <p className="text-sm font-medium text-ink-muted">总体进度</p>
                <div className="mt-4 flex items-center gap-4">
                  <ProgressRing progress={overallProgress} size={72} stroke={7} />
                  <div>
                    <p className="font-display text-2xl font-bold text-ink">{completedCount}/{totalLessons}</p>
                    <p className="text-sm text-ink-muted">已完成单元</p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
                <p className="text-sm font-medium text-ink-muted">连续打卡</p>
                <div className="mt-4 flex items-end gap-3">
                  <span className="font-display text-5xl font-bold text-terracotta">{streak}</span>
                  <span className="mb-2 text-sm font-medium text-ink-muted">天</span>
                </div>
                <p className="mt-2 text-sm text-ink-muted">坚持就是胜利，今天也学一点吧！</p>
              </div>
              <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
                <p className="text-sm font-medium text-ink-muted">今日推荐</p>
                <p className="mt-4 font-display text-lg font-bold text-ink">
                  {featuredLangs.length > 0 ? `继续你的 ${featuredLangs.map((l) => langMeta[l].greeting.split(",")[0]).join(" / ")} 学习` : "选择一门语言开始吧"}
                </p>
                <Link
                  to="/recommend"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-terracotta hover:underline"
                >
                  查看推荐路径 <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 语言入口 */}
      <section className="py-16">
        <div className="container">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold text-ink">选择你的目的地</h2>
              <p className="mt-2 text-ink-muted">从英语、日语、韩语中挑选，开启专属学习路径</p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1 font-bold text-ink hover:text-terracotta"
            >
              查看全部课程 <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {(Object.keys(langMeta) as LangCode[]).map((lang) => (
              <Link
                key={lang}
                to={`/courses?lang=${lang}`}
                className="group relative overflow-hidden rounded-3xl border-2 border-ink/10 bg-parchment-100 p-8 shadow-paper transition hover:-translate-y-1 hover:shadow-float"
              >
                <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${langMeta[lang].color} opacity-20 transition group-hover:scale-110`} />
                <LanguageBadge lang={lang} showLocal />
                <p className="mt-4 font-display text-2xl font-bold text-ink">{langMeta[lang].greeting}</p>
                <p className="mt-2 text-sm text-ink-muted">
                  {courses.filter((c) => c.lang === lang).length} 门课程 ·{" "}
                  {courses.filter((c) => c.lang === lang).reduce((s, c) => s + c.unitCount, 0)} 个单元
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 互动模块简介 */}
      <section className="border-t-2 border-ink/10 py-16">
        <div className="container">
          <h2 className="text-center font-display text-3xl font-bold text-ink">四大互动学习模块</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-ink-muted">
            听、说、读、写全覆盖，让知识真正留在大脑里
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BookOpen, title: "单词记忆", desc: "闪卡翻转、拼写测试", color: "text-sage" },
              { icon: Pencil, title: "语法练习", desc: "选择填空、即时解析", color: "text-terracotta" },
              { icon: Mic, title: "口语跟读", desc: "示范发音、模拟评分", color: "text-mustard" },
              { icon: Headphones, title: "听力训练", desc: "听写输入、语速调节", color: "text-ink" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 text-center shadow-paper"
              >
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ink/5 ${item.color}`}>
                  <item.icon size={28} />
                </div>
                <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
