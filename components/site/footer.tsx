import Link from "next/link";
import { Clapperboard } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-md border border-blue-300/30 bg-white/8">
              <Clapperboard className="h-4 w-4 text-blue-200" />
            </span>
            <span className="font-semibold uppercase tracking-[0.22em]">
              AI Film Studio
            </span>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/58">
            以人工智能为核心生产力，为电影预告、品牌影像、短剧、动画与视觉特效构建高质感叙事系统。
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">导航</h3>
          <div className="grid gap-3 text-sm text-white/58">
            <Link href="/projects">作品案例</Link>
            <Link href="/about">关于我们</Link>
            <Link href="/contact">联系我们</Link>
            <Link href="/admin">CMS后台</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">联系</h3>
          <div className="grid gap-3 text-sm text-white/58">
            <span>hello@aifilm.studio</span>
            <span>+86 400-888-2026</span>
            <span>上海市徐汇区AI影像产业园</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
