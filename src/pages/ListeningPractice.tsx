import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Play, RotateCcw, ThumbsUp, Volume2, XCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useStore } from "@/store/useStore";
import { getLessonById, getCourseById } from "@/data/courses";
import { getListeningByLesson } from "@/data/exercises";

export default function ListeningPractice() {
  const { lessonId = "" } = useParams();
  const { recordExercise } = useStore();
  const lesson = getLessonById(lessonId);
  const course = lesson ? getCourseById(lesson.courseId) : undefined;
  const items = getListeningByLesson(lessonId);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [input, setInput] = useState("");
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
          <h1 className="font-display text-2xl font-bold text-ink">暂无听力题</h1>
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
  const isCorrect = input.trim().toLowerCase() === current.sentence.trim().toLowerCase();
  const langMap: Record<string, string> = { en: "en-US", ja: "ja-JP", ko: "ko-KR" };

  function playAudio() {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(current.sentence);
    utter.lang = langMap[course.lang] || "en-US";
    utter.rate = speed * current.speed;
    utter.onstart = () => setPlaying(true);
    utter.onend = () => setPlaying(false);
    window.speechSynthesis.speak(utter);
  }

  function handleSubmit() {
    if (submitted) return;
    setSubmitted(true);
    recordExercise(lessonId, "listening", isCorrect);
    setResults((prev) => [...prev, isCorrect]);
  }

  function next() {
    if (index >= items.length - 1) {
      setIndex((prev) => prev + 1);
    } else {
      setIndex((prev) => prev + 1);
      setInput("");
      setSubmitted(false);
    }
  }

  function restart() {
    setIndex(0);
    setInput("");
    setSubmitted(false);
    setResults([]);
    setSpeed(1);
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
              <h1 className="font-display text-2xl font-bold text-ink">听力训练</h1>
            </div>
            <div className="text-sm font-bold text-ink-muted">
              {Math.min(index + 1, items.length)} / {items.length}
            </div>
          </div>

          {!finished ? (
            <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper md:p-8">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <button
                  onClick={playAudio}
                  disabled={playing}
                  className="flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-bold text-parchment-100 hover:bg-ink-light disabled:opacity-60"
                >
                  {playing ? <Volume2 size={18} /> : <Play size={18} />}
                  {playing ? "播放中" : "播放音频"}
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-ink-muted">语速</span>
                  <select
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    className="rounded-full border-2 border-ink/10 bg-transparent px-3 py-2 text-sm"
                  >
                    <option value={0.75}>0.75x</option>
                    <option value={1}>1x</option>
                    <option value={1.25}>1.25x</option>
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label className="text-sm font-medium text-ink-muted">听到的内容</label>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={submitted}
                  placeholder="请在此处输入你听到的句子"
                  className="mt-2 w-full rounded-2xl border-2 border-ink/10 bg-parchment-50 px-4 py-4 text-ink disabled:opacity-60"
                />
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
                  <p className="mt-1 text-sm">{current.sentence}</p>
                  <p className="text-xs opacity-80">{current.sentenceLocal}</p>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                {!submitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={!input.trim()}
                    className="rounded-full bg-ink px-6 py-3 font-bold text-parchment-100 disabled:opacity-50 hover:bg-ink-light"
                  >
                    提交
                  </button>
                ) : (
                  <button
                    onClick={next}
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
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">听力练习完成！</h2>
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
