import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useStore } from "@/store/useStore";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.includes("@") || password.length < 6) {
      setError("请输入有效的邮箱和至少 6 位密码");
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    const ok = login(email, password);
    if (ok) {
      navigate("/dashboard");
    } else {
      setError("邮箱或密码错误");
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  }

  return (
    <Layout>
      <section className="flex flex-1 items-center justify-center py-16">
        <div
          className={`w-full max-w-md rounded-3xl border-2 border-ink/10 bg-parchment-100 p-8 shadow-float ${
            shake ? "animate-wiggle" : ""
          }`}
        >
          <h1 className="text-center font-display text-3xl font-bold text-ink">欢迎回来</h1>
          <p className="mt-2 text-center text-sm text-ink-muted">登录后继续你的语言之旅</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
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

            {error && (
              <p className="text-center text-sm font-medium text-terracotta">{error}</p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 font-bold text-parchment-100 hover:bg-ink-light"
            >
              登录 <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-muted">
            还没有账号？{" "}
            <Link to="/register" className="font-bold text-terracotta hover:underline">
              立即注册
            </Link>
          </p>
        </div>
      </section>
    </Layout>
  );
}
