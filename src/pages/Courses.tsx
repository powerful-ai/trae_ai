import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Clock, BookOpen } from "lucide-react";
import Layout from "@/components/layout/Layout";
import LanguageBadge from "@/components/LanguageBadge";
import ProgressRing from "@/components/ProgressRing";
import { useStore } from "@/store/useStore";
import { courses, getLessonsByCourse } from "@/data/courses";
import type { LangCode, LevelCode } from "@/types";

const langs: { code: LangCode | "all"; label: string }[] = [
  { code: "all", label: "全部" },
  { code: "en", label: "英语" },
  { code: "ja", label: "日语" },
  { code: "ko", label: "韩语" },
];

const levels: { code: LevelCode | "all"; label: string }[] = [
  { code: "all", label: "全部等级" },
  { code: "beginner", label: "初级" },
  { code: "intermediate", label: "中级" },
];

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { progress } = useStore();
  const [search, setSearch] = useState("");

  const activeLang = (searchParams.get("lang") as LangCode | "all") || "all";
  const activeLevel = (searchParams.get("level") as LevelCode | "all") || "all";

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchLang = activeLang === "all" || c.lang === activeLang;
      const matchLevel = activeLevel === "all" || c.level === activeLevel;
      const matchSearch =
        search.trim() === "" ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.titleLocal.includes(search);
      return matchLang && matchLevel && matchSearch;
    });
  }, [activeLang, activeLevel, search]);

  function setLang(code: LangCode | "all") {
    const next = new URLSearchParams(searchParams);
    if (code === "all") next.delete("lang");
    else next.set("lang", code);
    setSearchParams(next);
  }

  function setLevel(code: LevelCode | "all") {
    const next = new URLSearchParams(searchParams);
    if (code === "all") next.delete("level");
    else next.set("level", code);
    setSearchParams(next);
  }

  function courseProgress(courseId: string): number {
    if (!progress) return 0;
    const lessonIds = getLessonsByCourse(courseId).map((l) => l.id);
    const completed = lessonIds.filter((id) => progress.completedLessons.includes(id)).length;
    return lessonIds.length ? (completed / lessonIds.length) * 100 : 0;
  }

  return (
    <Layout>
      <section className="py-12">
        <div className="container">
          <div className="mb-8">
            <h1 className="font-display text-4xl font-bold text-ink">课程中心</h1>
            <p className="mt-2 text-ink-muted">按语言与等级筛选，找到适合你的课程</p>
          </div>

          {/* 筛选栏 */}
          <div className="mb-8 flex flex-col gap-4 rounded-3xl border-2 border-ink/10 bg-parchment-100 p-4 shadow-paper md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {langs.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    activeLang === l.code
                      ? "bg-ink text-parchment-100"
                      : "bg-ink/5 text-ink hover:bg-ink/10"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={activeLevel}
                onChange={(e) => setLevel(e.target.value as LevelCode | "all")}
                className="rounded-full border-2 border-ink/10 bg-transparent px-4 py-2 text-sm font-medium text-ink"
              >
                {levels.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="搜索课程"
                  className="rounded-full border-2 border-ink/10 bg-transparent py-2 pl-9 pr-4 text-sm text-ink placeholder:text-ink-muted"
                />
              </div>
            </div>
          </div>

          {/* 课程卡片 */}
          {filtered.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-ink/10 py-20 text-center">
              <p className="text-ink-muted">没有找到匹配的课程</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((course) => {
                const duration = getLessonsByCourse(course.id).reduce((s, l) => s + l.duration, 0);
                const p = courseProgress(course.id);
                return (
                  <Link
                    key={course.id}
                    to={`/course/${course.id}`}
                    className="group flex flex-col rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper transition hover:-translate-y-1 hover:shadow-float"
                  >
                    <div className="mb-4 flex items-start justify-between">
                      <LanguageBadge lang={course.lang} showLocal />
                      <ProgressRing progress={p} size={52} stroke={5} color={course.accentColor} />
                    </div>
                    <h3 className="font-display text-xl font-bold text-ink">{course.title}</h3>
                    <p className="text-sm text-ink-muted">{course.titleLocal}</p>
                    <p className="mt-3 line-clamp-2 text-sm text-ink-muted">{course.description}</p>
                    <div className="mt-auto flex items-center gap-4 pt-5 text-xs font-medium text-ink-muted">
                      <span className="flex items-center gap-1">
                        <BookOpen size={14} /> {course.unitCount} 单元
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} /> {duration} 分钟
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
