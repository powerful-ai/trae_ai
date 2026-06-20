import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock, Play } from "lucide-react";
import Layout from "@/components/layout/Layout";
import LanguageBadge from "@/components/LanguageBadge";
import { useStore } from "@/store/useStore";
import { getCourseById, getLessonsByCourse } from "@/data/courses";

export default function CourseDetail() {
  const { courseId = "" } = useParams();
  const { progress } = useStore();
  const course = getCourseById(courseId);
  const lessons = getLessonsByCourse(courseId);

  if (!course) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-ink">课程不存在</h1>
          <Link to="/courses" className="mt-4 inline-block text-terracotta hover:underline">
            返回课程中心
          </Link>
        </div>
      </Layout>
    );
  }

  const completedCount = lessons.filter((l) => progress?.completedLessons.includes(l.id)).length;

  return (
    <Layout>
      <section className="py-12">
        <div className="container">
          <Link
            to="/courses"
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-ink"
          >
            <ArrowLeft size={16} /> 返回课程中心
          </Link>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* 课程信息 */}
            <div className="lg:col-span-1">
              <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
                <LanguageBadge lang={course.lang} showLocal />
                <h1 className="mt-4 font-display text-3xl font-bold text-ink">{course.title}</h1>
                <p className="text-ink-muted">{course.titleLocal}</p>
                <p className="mt-4 text-sm text-ink-muted">{course.description}</p>
                <div className="mt-6 flex items-center gap-4 text-sm text-ink-muted">
                  <span className="rounded-full bg-ink/5 px-3 py-1">
                    {course.level === "beginner" ? "初级" : "中级"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {lessons.reduce((s, l) => s + l.duration, 0)} 分钟
                  </span>
                </div>
                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-sm font-medium">
                    <span className="text-ink-muted">课程进度</span>
                    <span className="text-ink">{completedCount}/{lessons.length}</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-ink/10">
                    <div
                      className="h-full rounded-full bg-sage transition-all duration-500"
                      style={{ width: `${lessons.length ? (completedCount / lessons.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 单元列表 */}
            <div className="lg:col-span-2">
              <h2 className="mb-6 font-display text-2xl font-bold text-ink">单元列表</h2>
              <div className="space-y-4">
                {lessons.map((lesson, index) => {
                  const completed = progress?.completedLessons.includes(lesson.id);
                  return (
                    <div
                      key={lesson.id}
                      className="flex items-center justify-between rounded-3xl border-2 border-ink/10 bg-parchment-100 p-5 shadow-paper transition hover:shadow-float"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display font-bold ${
                            completed ? "bg-sage text-parchment-100" : "bg-ink/5 text-ink"
                          }`}
                        >
                          {completed ? <CheckCircle2 size={20} /> : index + 1}
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-ink">{lesson.title}</h3>
                          <p className="text-sm text-ink-muted">{lesson.titleLocal}</p>
                          <p className="mt-1 text-xs text-ink-muted">{lesson.description}</p>
                        </div>
                      </div>
                      <Link
                        to={`/lesson/${lesson.id}`}
                        className={`flex shrink-0 items-center gap-1 rounded-full px-4 py-2 text-sm font-bold ${
                          completed
                            ? "border-2 border-sage text-sage hover:bg-sage/10"
                            : "bg-ink text-parchment-100 hover:bg-ink-light"
                        }`}
                      >
                        {completed ? "复习" : "开始"} <Play size={14} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
