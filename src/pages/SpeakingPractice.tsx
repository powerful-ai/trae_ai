import { useState, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Mic, Play, RotateCcw, Square, ThumbsUp, Volume2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useStore } from "@/store/useStore";
import { getLessonById, getCourseById } from "@/data/courses";
import { getSpeakingByLesson } from "@/data/exercises";

export default function SpeakingPractice() {
  const { lessonId = "" } = useParams();
  const { recordExercise } = useStore();
  const lesson = getLessonById(lessonId);
  const course = lesson ? getCourseById(lesson.courseId) : undefined;
  const items = getSpeakingByLesson(lessonId);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [recording, setRecording] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const timeoutRef = useRef<number | null>(null);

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
          <h1 className="font-display text-2xl font-bold text-ink">暂无口语题</h1>
          <Link to={`/lesson/${lessonId}`} className="mt-4 inline-block text-terracotta hover:underline">
            返回单元
          </Link>
        </div>
      </Layout>
    );
  }

  const current = items[index];
  const langMap: Record<string, string> = { en: "en-US", ja: "ja-JP", ko: "ko-KR" };

  function playSample() {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(current.sentence);
    utter.lang = langMap[course.lang] || "en-US";
    utter.rate = 0.9;
    utter.onstart = () => setPlaying(true);
    utter.onend = () => setPlaying(false);
    window.speechSynthesis.speak(utter);
  }

  function toggleRecord() {
    if (recording) {
      setRecording(false);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      // 模拟评分：80-100 之间
      const simulated = Math.floor(Math.random() * 21) + 80;
      setScore(simulated);
      recordExercise(lessonId, "speaking", simulated >= 85);
    } else {
      setScore(null);
      setRecording(true);
      timeoutRef.current = window.setTimeout(() => {
        toggleRecord();
      }, 2500);
    }
  }

  function next() {
    if (index >= items.length - 1) {
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setScore(null);
      setRecording(false);
    }
  }

  function restart() {
    setIndex(0);
    setScore(null);
    setRecording(false);
    setFinished(false);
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
              <h1 className="font-display text-2xl font-bold text-ink">口语跟读</h1>
            </div>
            <div className="text-sm font-bold text-ink-muted">
              {Math.min(index + 1, items.length)} / {items.length}
            </div>
          </div>

          {!finished ? (
            <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 text-center shadow-paper md:p-10">
              <p className="font-display text-2xl font-bold text-ink md:text-3xl">{current.sentence}</p>
              <p className="mt-2 text-ink-muted">{current.sentenceLocal}</p>
              <p className="mt-1 text-xs text-ink-muted">提示：{current.hint}</p>

              <div className="mt-8 flex justify-center gap-4">
                <button
                  onClick={playSample}
                  disabled={playing}
                  className="flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-bold text-ink hover:bg-ink hover:text-parchment-100 disabled:opacity-60"
                >
                  {playing ? <Volume2 size={18} /> : <Play size={18} />}
                  {playing ? "播放中" : "播放示范"}
                </button>
                <button
                  onClick={toggleRecord}
                  className={`flex items-center gap-2 rounded-full px-6 py-3 font-bold text-parchment-100 ${
                    recording ? "bg-terracotta animate-pulse" : "bg-sage hover:bg-sage-dark"
                  }`}
                >
                  {recording ? <Square size={18} /> : <Mic size={18} />}
                  {recording ? "停止录音" : "开始录音"}
                </button>
              </div>

              {recording && (
                <div className="mt-6 flex h-12 items-center justify-center gap-1">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-1.5 rounded-full bg-terracotta"
                      style={{
                        height: `${Math.max(20, Math.random() * 80)}%`,
                        animation: "pulse 1s infinite",
                        animationDelay: `${i * 80}ms`,
                      }}
                    />
                  ))}
                </div>
              )}

              {score !== null && (
                <div className="mt-8 rounded-2xl border-2 border-sage bg-sage/10 p-4 text-sage-dark">
                  <p className="font-display text-3xl font-bold">{score}</p>
                  <p className="text-sm">发音相似度评分</p>
                </div>
              )}

              <div className="mt-8 flex justify-end">
                <button
                  onClick={next}
                  className="rounded-full bg-ink px-6 py-3 font-bold text-parchment-100 hover:bg-ink-light"
                >
                  {index >= items.length - 1 ? "完成" : "下一题"}
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-8 text-center shadow-paper">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mustard text-ink">
                <ThumbsUp size={32} />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">口语练习完成！</h2>
              <p className="mt-2 text-ink-muted">继续开口说，流利度会越来越高</p>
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
