import type { LangCode } from "@/types";

const langMeta: Record<LangCode, { label: string; local: string; color: string }> = {
  en: { label: "英语", local: "English", color: "bg-sage/20 text-sage-dark" },
  ja: { label: "日语", local: "日本語", color: "bg-terracotta/15 text-terracotta-dark" },
  ko: { label: "韩语", local: "한국어", color: "bg-mustard/30 text-ink" },
};

interface LanguageBadgeProps {
  lang: LangCode;
  showLocal?: boolean;
}

export default function LanguageBadge({ lang, showLocal = false }: LanguageBadgeProps) {
  const meta = langMeta[lang];
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${meta.color}`}
    >
      {meta.label}
      {showLocal && <span className="ml-1 opacity-80">· {meta.local}</span>}
    </span>
  );
}
