import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, RotateCcw, CheckCircle2, XCircle, ThumbsUp } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useStore } from "@/store/useStore";
import { getLessonById, getCourseById } from "@/data/courses";
import { getVocabByLesson } from "@/data/exercises";

export default function VocabPractice() {
  const { lessonId = "" } = useParams();
  const { recordExercise } = useStore();
  const lesson = getLessonById(lessonId);
  const course = lesson ? getCourseById(lesson.courseId) : undefined;
  const items = getVocabByLesson(lessonId);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);

  if (!lesson || !course) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-ink">单元不存在</h1>
        </div>
      </Layout>
    );
  }

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-ink">暂无单词</h1>
          <Link to={`/lesson/${lessonId}`} className="mt-4 inline-block text-terracotta hover:underline">
            返回单元
          </Link>
        </div>
      </Layout>
    );
  }

  const current = items[index];
  const finished = index >= items.length;
  const correctCount = results.filter(Boolean).length;

  function handleRate(known: boolean) {
    recordExercise(lessonId, "vocab", known);
    setResults((prev) => [...prev, known]);
    setFlipped(false);
    setIndex((prev) => prev + 1);
  }

  function restart() {
    setIndex(0);
    setFlipped(false);
    setResults([]);
  }

  return (
    <Layout>
      <section className="py-10">
        <div className="container max-w-2xl">
          <Link
            to={`/lesson/${lessonId}`}
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-ink"
          >
            <ArrowLeft size={16} /> 返回单元
          </Link>

          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-ink-muted">{course.title} · {lesson.title}</p>
              <h1 className="font-display text-2xl font-bold text-ink">单词记忆</h1>
            </div>
            <div className="text-sm font-bold text-ink-muted">
              {Math.min(index + 1, items.length)} / {items.length}
            </div>
          </div>

          {!finished ? (
            <>
              <div
                className={`flip-card mx-auto mb-8 h-80 w-full cursor-pointer ${flipped ? "flipped" : ""}`}
                onClick={() => setFlipped(!flipped)}
              >
                <div className="flip-card-inner relative h-full w-full">
                  <div className="flip-card-front absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 border-ink/10 bg-parchment-100 p-8 shadow-float">
                    <span className="rounded-full bg-sage/15 px-3 py-1 text-xs font-bold text-sage-dark">
                      点击查看释义
                    </span>
                    <p className="mt-6 text-center font-display text-4xl font-bold text-ink">{current.word}</p>
                    {current.reading && (
                      <p className="mt-2 text-lg text-ink-muted">{current.reading}</p>
                    )}
                  </div>
                  <div className="flip-card-back absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 border-ink/10 bg-parchment-100 p-8 shadow-float">
                    <p className="text-center font-display text-3xl font-bold text-terracotta">{current.meaning}</p>
                    <p className="mt-4 text-center text-lg text-ink">{current.example}</p>
                    <p className="mt-2 text-center text-sm text-ink-muted">{current.exampleTranslation}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => handleRate(false)}
                  className="flex items-center gap-2 rounded-full border-2 border-terracotta px-6 py-3 font-bold text-terracotta hover:bg-terracotta/10"
                >
                  <XCircle size={18} /> 还不认识
                </button>
                <button
                  onClick={() => handleRate(true)}
                  className="flex items-center gap-2 rounded-full bg-sage px-6 py-3 font-bold text-parchment-100 hover:bg-sage-dark"
                >
                  <CheckCircle2 size={18} /> 已掌握
                </button>
              </div>
            </>
          ) : (
            <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-8 text-center shadow-paper">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mustard text-ink">
                <ThumbsUp size={32} />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">练习完成！</h2>
              <p className="mt-2 text-ink-muted">
                你掌握了 {correctCount} / {items.length} 个单词
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  onClick={restart}
                  className="flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-bold text-ink hover:bg-ink hover:text-parchment-100"
                >
                  <RotateCcw size={18} /> 再来一遍
                </button>
                <Link
                  to={`/lesson/${lessonId}`}
                  className="rounded-full bg-ink px-6 py-3 font-bold text-parchment-100 hover:bg-ink-light"
                >
                  返回单元
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
