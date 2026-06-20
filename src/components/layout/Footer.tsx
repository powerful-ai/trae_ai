import { Compass, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink/10 bg-parchment-100 py-10">
      <div className="container flex flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-2 text-ink">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-parchment-100">
            <Compass size={16} strokeWidth={2.5} />
          </div>
          <span className="font-display text-lg font-bold">LinguaJourney</span>
        </div>
        <p className="max-w-md text-sm text-ink-muted">
          用沉浸式体验开启你的多语种学习之旅。英语、日语、韩语，随时随地，想学就学。
        </p>
        <p className="flex items-center gap-1 text-xs text-ink-muted">
          Made with <Heart size={12} className="fill-terracotta text-terracotta" /> for language learners
        </p>
      </div>
    </footer>
  );
}
