import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, ArrowRight, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useStore } from "@/store/useStore";
import type { LangCode, LevelCode } from "@/types";

const langs: { code: LangCode; label: string }[] = [
  { code: "en", label: "英语" },
  { code: "ja", label: "日语" },
  { code: "ko", label: "韩语" },
];

const levels: { code: LevelCode; label: string }[] = [
  { code: "beginner", label: "初级" },
  { code: "intermediate", label: "中级" },
  { code: "advanced", label: "高级" },
];

export default function Register() {
  const navigate = useNavigate();
  const { register } = useStore();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedLangs, setSelectedLangs] = useState<LangCode[]>(["en"]);
  const [level, setLevel] = useState<LevelCode>("beginner");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  function toggleLang(code: LangCode) {
    setSelectedLangs((prev) =>
      prev.includes(code) ? prev.filter((l) => l !== code) : [...prev, code]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (username.length < 2 || !email.includes("@") || password.length < 6) {
      setError("请填写完整信息，密码至少 6 位");
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    if (selectedLangs.length === 0) {
      setError("请至少选择一门目标语言");
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    const ok = register(username, email, password);
    if (ok) {
      // 注册后更新偏好
      const { user, updateProfile } = useStore.getState();
      if (user) {
        updateProfile({ targetLangs: selectedLangs, level });
      }
      navigate("/dashboard");
    } else {
      setError("该邮箱已注册");
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  }

  return (
    <Layout>
      <section className="flex flex-1 items-center justify-center py-16">
        <div
          className={`w-full max-w-lg rounded-3xl border-2 border-ink/10 bg-parchment-100 p-8 shadow-float ${
            shake ? "animate-wiggle" : ""
          }`}
        >
          <h1 className="text-center font-display text-3xl font-bold text-ink">创建账号</h1>
          <p className="mt-2 text-center text-sm text-ink-muted">告诉我们你的学习目标</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">用户名</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="你的昵称"
                  className="w-full rounded-full border-2 border-ink/10 bg-parchment-50 py-3 pl-10 pr-4 text-ink"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">邮箱</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-full border-2 border-ink/10 bg-parchment-50 py-3 pl-10 pr-4 text-ink"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">密码</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="至少 6 位字符"
                  className="w-full rounded-full border-2 border-ink/10 bg-parchment-50 py-3 pl-10 pr-4 text-ink"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-ink">目标语言</label>
              <div className="flex flex-wrap gap-2">
                {langs.map((l) => {
                  const selected = selectedLangs.includes(l.code);
                  return (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => toggleLang(l.code)}
                      className={`flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                        selected
                          ? "border-ink bg-ink text-parchment-100"
                          : "border-ink/10 text-ink hover:border-ink/30"
                      }`}
                    >
                      {selected && <Check size={14} />}
                      {l.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-ink">当前水平</label>
              <div className="flex flex-wrap gap-2">
                {levels.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLevel(l.code)}
                    className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                      level === l.code
                        ? "border-ink bg-ink text-parchment-100"
                        : "border-ink/10 text-ink hover:border-ink/30"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-center text-sm font-medium text-terracotta">{error}</p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 font-bold text-parchment-100 hover:bg-ink-light"
            >
              注册 <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-muted">
            已有账号？{" "}
            <Link to="/login" className="font-bold text-terracotta hover:underline">
              直接登录
            </Link>
          </p>
        </div>
      </section>
    </Layout>
  );
}
