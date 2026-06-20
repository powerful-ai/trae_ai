import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, CheckCircle2, Headphones, Mic, Pencil } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useStore } from "@/store/useStore";
import { getCourseById, getLessonById } from "@/data/courses";
import { getVocabByLesson, getGrammarByLesson, getSpeakingByLesson, getListeningByLesson } from "@/data/exercises";

const modules = [
  {
    type: "vocab",
    title: "单词记忆",
    desc: "通过闪卡记忆核心词汇",
    icon: BookOpen,
    color: "bg-sage",
    count: (id: string) => getVocabByLesson(id).length,
  },
  {
    type: "grammar",
    title: "语法练习",
    desc: "选择题与填空即时判分",
    icon: Pencil,
    color: "bg-terracotta",
    count: (id: string) => getGrammarByLesson(id).length,
  },
  {
    type: "speaking",
    title: "口语跟读",
    desc: "模仿示范句并获得反馈",
    icon: Mic,
    color: "bg-mustard",
    count: (id: string) => getSpeakingByLesson(id).length,
  },
  {
    type: "listening",
    title: "听力训练",
    desc: "听写输入与语速调节",
    icon: Headphones,
    color: "bg-ink",
    count: (id: string) => getListeningByLesson(id).length,
  },
];

export default function Lesson() {
  const { lessonId = "" } = useParams();
  const { progress, completeLesson } = useStore();
  const lesson = getLessonById(lessonId);
  const course = lesson ? getCourseById(lesson.courseId) : undefined;
  const completed = progress?.completedLessons.includes(lessonId);

  if (!lesson || !course) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-ink">单元不存在</h1>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-12">
        <div className="container">
          <Link
            to={`/course/${course.id}`}
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-ink"
          >
            <ArrowLeft size={16} /> 返回课程
          </Link>

          <div className="mb-8 rounded-3xl border-2 border-ink/10 bg-parchment-100 p-8 shadow-paper">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-medium text-ink-muted">
                  第 {lesson.order} 单元 · {course.title}
                </p>
                <h1 className="mt-1 font-display text-3xl font-bold text-ink">{lesson.title}</h1>
                <p className="text-ink-muted">{lesson.titleLocal}</p>
              </div>
              <button
                onClick={() => completeLesson(lessonId)}
                disabled={completed}
                className={`flex items-center gap-2 rounded-full px-6 py-3 font-bold ${
                  completed
                    ? "cursor-default bg-sage/20 text-sage-dark"
                    : "bg-sage text-parchment-100 hover:bg-sage-dark"
                }`}
              >
                <CheckCircle2 size={18} />
                {completed ? "已完成" : "标记完成"}
              </button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {modules.map((m) => {
              const count = m.count(lessonId);
              return (
                <Link
                  key={m.type}
                  to={`/practice/${m.type}/${lessonId}`}
                  className="group flex items-start gap-5 rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper transition hover:-translate-y-1 hover:shadow-float"
                >
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${m.color} text-parchment-100`}
                  >
                    <m.icon size={28} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold text-ink">{m.title}</h3>
                      <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-bold text-ink-muted">
                        {count} 题
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink-muted">{m.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
