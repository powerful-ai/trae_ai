import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw, ThumbsUp } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useStore } from "@/store/useStore";
import { getLessonById, getCourseById } from "@/data/courses";
import { getGrammarByLesson } from "@/data/exercises";

export default function GrammarPractice() {
  const { lessonId = "" } = useParams();
  const { recordExercise } = useStore();
  const lesson = getLessonById(lessonId);
  const course = lesson ? getCourseById(lesson.courseId) : undefined;
  const items = getGrammarByLesson(lessonId);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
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
          <h1 className="font-display text-2xl font-bold text-ink">暂无语法题</h1>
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
  const isCorrect = selected === current.answer;

  function handleSubmit() {
    if (!selected || submitted) return;
    setSubmitted(true);
    recordExercise(lessonId, "grammar", isCorrect);
    setResults((prev) => [...prev, isCorrect]);
  }

  function handleNext() {
    setSelected(null);
    setSubmitted(false);
    setIndex((prev) => prev + 1);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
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
              <h1 className="font-display text-2xl font-bold text-ink">语法练习</h1>
            </div>
            <div className="text-sm font-bold text-ink-muted">
              {Math.min(index + 1, items.length)} / {items.length}
            </div>
          </div>

          {!finished ? (
            <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper md:p-8">
              <p className="font-display text-xl font-bold text-ink">{current.question}</p>

              <div className="mt-6 space-y-3">
                {current.options.map((opt) => {
                  let btnClass =
                    "w-full rounded-2xl border-2 px-5 py-4 text-left font-medium transition ";
                  if (submitted) {
                    if (opt === current.answer) {
                      btnClass += "border-sage bg-sage/10 text-sage-dark";
                    } else if (opt === selected) {
                      btnClass += "border-terracotta bg-terracotta/10 text-terracotta";
                    } else {
                      btnClass += "border-ink/10 bg-parchment-50 text-ink-muted";
                    }
                  } else {
                    btnClass +=
                      selected === opt
                        ? "border-ink bg-ink text-parchment-100"
                        : "border-ink/10 bg-parchment-50 text-ink hover:border-ink/30";
                  }
                  return (
                    <button
                      key={opt}
                      disabled={submitted}
                      onClick={() => setSelected(opt)}
                      className={btnClass}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-6 rounded-2xl border-2 p-4 ${
                    isCorrect
                      ? "border-sage bg-sage/10 text-sage-dark"
                      : "border-terracotta bg-terracotta/10 text-terracotta-dark"
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                    {isCorrect ? "回答正确" : "回答错误"}
                  </div>
                  <p className="mt-1 text-sm">{current.explanation}</p>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                {!submitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={!selected}
                    className="rounded-full bg-ink px-6 py-3 font-bold text-parchment-100 disabled:opacity-50 hover:bg-ink-light"
                  >
                    提交
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="rounded-full bg-sage px-6 py-3 font-bold text-parchment-100 hover:bg-sage-dark"
                  >
                    下一题
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-8 text-center shadow-paper">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mustard text-ink">
                <ThumbsUp size={32} />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">练习完成！</h2>
              <p className="mt-2 text-ink-muted">
                正确 {correctCount} / {items.length} 题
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
