import { useMemo, useState } from "react";
import { Heart, MessageCircle, Send, ThumbsUp } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useStore } from "@/store/useStore";
import { topics } from "@/data/community";

function formatTime(ts: number): string {
  const diff = Date.now() - ts;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "刚刚";
  if (minutes < 60) return `${minutes} 分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;
  return `${Math.floor(hours / 24)} 天前`;
}

export default function Community() {
  const { user, posts, likePost, addPost, addComment } = useStore();
  const [activeTopic, setActiveTopic] = useState("全部");
  const [newTopic, setNewTopic] = useState("学习打卡");
  const [newContent, setNewContent] = useState("");
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    if (activeTopic === "全部") return posts;
    return posts.filter((p) => p.topic === activeTopic);
  }, [posts, activeTopic]);

  function handlePost() {
    if (!user || !newContent.trim()) return;
    addPost(newTopic, newContent.trim());
    setNewContent("");
  }

  function handleComment(postId: string) {
    const content = commentInputs[postId]?.trim();
    if (!user || !content) return;
    addComment(postId, content);
    setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
  }

  return (
    <Layout>
      <section className="py-12">
        <div className="container">
          <div className="mb-8">
            <h1 className="font-display text-4xl font-bold text-ink">学习社区</h1>
            <p className="mt-2 text-ink-muted">与同学交流心得、分享进步、互相激励</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* 左侧：发帖与筛选 */}
            <div className="space-y-6 lg:col-span-1">
              <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
                <h2 className="mb-4 font-display text-lg font-bold text-ink">发布新帖</h2>
                {!user ? (
                  <p className="text-sm text-ink-muted">登录后即可发帖和评论</p>
                ) : (
                  <div className="space-y-3">
                    <select
                      value={newTopic}
                      onChange={(e) => setNewTopic(e.target.value)}
                      className="w-full rounded-2xl border-2 border-ink/10 bg-transparent px-4 py-2 text-sm text-ink"
                    >
                      {topics
                        .filter((t) => t !== "全部")
                        .map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                    </select>
                    <textarea
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      placeholder="分享你的学习心得..."
                      rows={4}
                      className="w-full resize-none rounded-2xl border-2 border-ink/10 bg-transparent px-4 py-3 text-sm text-ink placeholder:text-ink-muted"
                    />
                    <button
                      onClick={handlePost}
                      disabled={!newContent.trim()}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-2.5 text-sm font-bold text-parchment-100 hover:bg-ink-light disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send size={16} /> 发布
                    </button>
                  </div>
                )}
              </div>

              <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
                <h2 className="mb-4 font-display text-lg font-bold text-ink">话题</h2>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveTopic(t)}
                      className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                        activeTopic === t
                          ? "bg-ink text-parchment-100"
                          : "bg-ink/5 text-ink hover:bg-ink/10"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 右侧：帖子列表 */}
            <div className="space-y-5 lg:col-span-2">
              {filtered.length === 0 ? (
                <div className="rounded-3xl border-2 border-dashed border-ink/10 py-20 text-center">
                  <p className="text-ink-muted">该话题下还没有帖子</p>
                </div>
              ) : (
                filtered.map((post) => {
                  const liked = user ? post.likedBy.includes(user.id) : false;
                  return (
                    <article
                      key={post.id}
                      className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-parchment-100 font-display font-bold">
                          {post.authorName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-display font-bold text-ink">{post.authorName}</p>
                          <p className="text-xs text-ink-muted">
                            {formatTime(post.createdAt)} · {post.topic}
                          </p>
                        </div>
                      </div>
                      <p className="whitespace-pre-wrap text-ink">{post.content}</p>

                      <div className="mt-5 flex items-center gap-6 border-t-2 border-ink/10 pt-4">
                        <button
                          onClick={() => likePost(post.id)}
                          disabled={!user}
                          className={`flex items-center gap-1.5 text-sm font-bold transition ${
                            liked ? "text-terracotta" : "text-ink-muted hover:text-ink"
                          } disabled:cursor-not-allowed`}
                        >
                          {liked ? <Heart size={18} fill="currentColor" /> : <ThumbsUp size={18} />}
                          {post.likes}
                        </button>
                        <button
                          onClick={() =>
                            setCommentInputs((prev) =>
                              prev[post.id] === undefined ? { ...prev, [post.id]: "" } : prev
                            )
                          }
                          className="flex items-center gap-1.5 text-sm font-bold text-ink-muted hover:text-ink"
                        >
                          <MessageCircle size={18} /> {post.comments.length}
                        </button>
                      </div>

                      {post.comments.length > 0 && (
                        <div className="mt-4 space-y-3 rounded-2xl bg-parchment-50 p-4">
                          {post.comments.map((c) => (
                            <div key={c.id} className="text-sm">
                              <span className="font-display font-bold text-ink">{c.authorName}：</span>
                              <span className="text-ink-muted">{c.content}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {user && commentInputs[post.id] !== undefined && (
                        <div className="mt-4 flex gap-2">
                          <input
                            type="text"
                            value={commentInputs[post.id]}
                            onChange={(e) =>
                              setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                            }
                            placeholder="写下你的评论..."
                            className="flex-1 rounded-full border-2 border-ink/10 bg-transparent px-4 py-2 text-sm text-ink placeholder:text-ink-muted"
                            onKeyDown={(e) => e.key === "Enter" && handleComment(post.id)}
                          />
                          <button
                            onClick={() => handleComment(post.id)}
                            disabled={!commentInputs[post.id]?.trim()}
                            className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-parchment-100 hover:bg-ink-light disabled:opacity-50"
                          >
                            发送
                          </button>
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
