import { Link } from "react-router-dom";
import { Calendar, Clock, Flame, TrendingUp } from "lucide-react";
import Layout from "@/components/layout/Layout";
import AuthGuard from "@/components/AuthGuard";
import ProgressRing from "@/components/ProgressRing";
import { useStore } from "@/store/useStore";
import { courses, getLessonsByCourse } from "@/data/courses";

const weekLabels = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];

function WeeklyChart({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex h-40 items-end justify-between gap-2">
      {data.map((value, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div className="relative w-full">
            <div
              className="w-full rounded-t-lg bg-terracotta transition-all duration-700"
              style={{ height: `${(value / max) * 120}px` }}
            />
          </div>
          <span className="text-xs font-medium text-ink-muted">{weekLabels[i]}</span>
          <span className="text-xs font-bold text-ink">{value}</span>
        </div>
      ))}
    </div>
  );
}

function DashboardContent() {
  const { user, progress } = useStore();
  if (!progress) return null;

  const totalMinutes = progress.weeklyMinutes.reduce((a, b) => a + b, 0);
  const vocabCount = progress.exerciseResults.filter((r) => r.type === "vocab").length;
  const grammarCount = progress.exerciseResults.filter((r) => r.type === "grammar").length;
  const speakingCount = progress.exerciseResults.filter((r) => r.type === "speaking").length;
  const listeningCount = progress.exerciseResults.filter((r) => r.type === "listening").length;

  const moduleStats = [
    { label: "单词", count: vocabCount, total: 20, color: "#81B29A" },
    { label: "语法", count: grammarCount, total: 10, color: "#E07A5F" },
    { label: "口语", count: speakingCount, total: 6, color: "#F2CC8F" },
    { label: "听力", count: listeningCount, total: 6, color: "#1B1F3B" },
  ];

  return (
    <section className="py-12">
      <div className="container">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-ink">学习仪表盘</h1>
          <p className="mt-2 text-ink-muted">你好，{user?.username}，来看看今天的学习数据吧</p>
        </div>

        {/* 关键数据 */}
        <div className="mb-8 grid gap-6 md:grid-cols-4">
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-5 shadow-paper">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                <Flame size={20} />
              </div>
              <div>
                <p className="text-xs text-ink-muted">连续打卡</p>
                <p className="font-display text-2xl font-bold text-ink">{progress.streakDays} 天</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-5 shadow-paper">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage/10 text-sage-dark">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-xs text-ink-muted">本周学习</p>
                <p className="font-display text-2xl font-bold text-ink">{totalMinutes} 分钟</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-5 shadow-paper">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mustard/30 text-ink">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-xs text-ink-muted">完成单元</p>
                <p className="font-display text-2xl font-bold text-ink">{progress.completedLessons.length}</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-5 shadow-paper">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/5 text-ink">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="text-xs text-ink-muted">练习总数</p>
                <p className="font-display text-2xl font-bold text-ink">{progress.exerciseResults.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* 周学习时长 */}
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper lg:col-span-2">
            <h2 className="mb-4 font-display text-xl font-bold text-ink">本周学习时长</h2>
            <WeeklyChart data={progress.weeklyMinutes} />
          </div>

          {/* 模块进度 */}
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
            <h2 className="mb-4 font-display text-xl font-bold text-ink">模块进度</h2>
            <div className="space-y-5">
              {moduleStats.map((m) => {
                const pct = Math.min(100, (m.count / m.total) * 100);
                return (
                  <div key={m.label}>
                    <div className="mb-1 flex justify-between text-sm font-medium">
                      <span className="text-ink">{m.label}</span>
                      <span className="text-ink-muted">{m.count}/{m.total}</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-ink/10">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: m.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 课程进度 */}
        <div className="mt-8">
          <h2 className="mb-4 font-display text-xl font-bold text-ink">课程进度</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses
              .filter((c) => user?.targetLangs.includes(c.lang))
              .map((course) => {
                const lessons = getLessonsByCourse(course.id);
                const completed = lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
                const pct = lessons.length ? (completed / lessons.length) * 100 : 0;
                return (
                  <Link
                    key={course.id}
                    to={`/course/${course.id}`}
                    className="flex items-center gap-4 rounded-3xl border-2 border-ink/10 bg-parchment-100 p-5 shadow-paper transition hover:shadow-float"
                  >
                    <ProgressRing progress={pct} size={64} stroke={6} color={course.accentColor} />
                    <div>
                      <h3 className="font-display font-bold text-ink">{course.title}</h3>
                      <p className="text-sm text-ink-muted">{completed}/{lessons.length} 单元</p>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Dashboard() {
  return (
    <AuthGuard>
      <Layout>
        <DashboardContent />
      </Layout>
    </AuthGuard>
  );
}
