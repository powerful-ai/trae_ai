import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, User as UserIcon, LogOut, Save } from "lucide-react";
import Layout from "@/components/layout/Layout";
import AuthGuard from "@/components/AuthGuard";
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

function ProfileContent() {
  const { user, logout, updateProfile } = useStore();
  const navigate = useNavigate();
  const [selectedLangs, setSelectedLangs] = useState<LangCode[]>(user?.targetLangs || []);
  const [level, setLevel] = useState<LevelCode>(user?.level || "beginner");
  const [saved, setSaved] = useState(false);

  function toggleLang(code: LangCode) {
    setSelectedLangs((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
    setSaved(false);
  }

  function handleSave() {
    updateProfile({ targetLangs: selectedLangs, level });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <section className="py-12">
      <div className="container max-w-3xl">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-ink">个人资料</h1>
          <p className="mt-2 text-ink-muted">管理你的学习目标和账户信息</p>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
            <h2 className="mb-4 font-display text-lg font-bold text-ink">基本信息</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-parchment-100">
                  <UserIcon size={24} />
                </div>
                <div>
                  <p className="font-display font-bold text-ink">{user?.username}</p>
                  <p className="text-sm text-ink-muted">学习者</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-ink-muted">
                <Mail size={18} />
                <span>{user?.email}</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border-2 border-ink/10 bg-parchment-100 p-6 shadow-paper">
            <h2 className="mb-4 font-display text-lg font-bold text-ink">学习目标</h2>

            <div className="mb-6">
              <p className="mb-3 text-sm font-medium text-ink">目标语言</p>
              <div className="flex flex-wrap gap-3">
                {langs.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => toggleLang(l.code)}
                    className={`rounded-full border-2 px-5 py-2 text-sm font-bold transition ${
                      selectedLangs.includes(l.code)
                        ? "border-ink bg-ink text-parchment-100"
                        : "border-ink/10 bg-transparent text-ink hover:border-ink/30"
                    }`}
                  >
                    {selectedLangs.includes(l.code) && <span className="mr-1">✓</span>}
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-ink">当前水平</p>
              <div className="flex flex-wrap gap-3">
                {levels.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLevel(l.code);
                      setSaved(false);
                    }}
                    className={`rounded-full border-2 px-5 py-2 text-sm font-bold transition ${
                      level === l.code
                        ? "border-ink bg-ink text-parchment-100"
                        : "border-ink/10 bg-transparent text-ink hover:border-ink/30"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-bold text-parchment-100 hover:bg-ink-light"
            >
              <Save size={18} /> {saved ? "已保存" : "保存修改"}
            </button>
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="flex items-center gap-2 rounded-full border-2 border-terracotta px-6 py-3 font-bold text-terracotta hover:bg-terracotta/10"
            >
              <LogOut size={18} /> 退出登录
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Profile() {
  return (
    <AuthGuard>
      <Layout>
        <ProfileContent />
      </Layout>
    </AuthGuard>
  );
}
