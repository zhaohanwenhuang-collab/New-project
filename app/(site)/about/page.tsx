import type { Metadata } from "next";
import { Cpu, Film, Rocket, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "关于我们",
  description: "了解AI Film Studio的创始团队、企业文化、服务内容与发展历程。"
};

const cards = [
  {
    title: "创始团队",
    icon: Film,
    text: "团队由导演、制片、AI影像艺术家、后期合成师和全栈工程师组成，覆盖从创意到交付的完整链路。"
  },
  {
    title: "企业文化",
    icon: Sparkles,
    text: "以审美为先，以效率为翼，以作品结果验证技术价值，让AI真正服务于影视创作。"
  },
  {
    title: "服务内容",
    icon: Cpu,
    text: "提供AI电影预告、AI短剧、AI动画、AI广告、品牌宣传片、角色设计和视觉特效制作。"
  },
  {
    title: "未来方向",
    icon: Rocket,
    text: "构建可规模化的AI影像资产库与虚拟制片工作流，持续拓展电影级叙事表达。"
  }
];

const timeline = [
  {
    year: "2023",
    text: "启动AI影像实验室，完成第一批AI广告与概念短片。"
  },
  {
    year: "2024",
    text: "建立角色一致性、镜头语言和后期合成标准流程。"
  },
  {
    year: "2025",
    text: "服务影视、文旅、汽车和科技品牌客户，推出AI短剧生产线。"
  },
  {
    year: "2026",
    text: "升级为AI Film Studio，打造电影级AI影像官网与CMS系统。"
  }
];

export default function AboutPage() {
  return (
    <main className="pt-24">
      <section className="section-shell">
        <p className="kicker mb-4">About</p>
        <h1 className="max-w-4xl text-4xl font-semibold md:text-6xl">
          让AI成为影视工业里的创作合伙人
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-white/62">
          我们专注于将生成式AI真正落地到影视生产链，从概念开发、角色设计、镜头生成到后期合成，
          为电影、短剧、广告和品牌内容提供更高效的视觉解决方案。
        </p>
      </section>

      <section className="container grid gap-4 pb-24 md:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ title, icon: Icon, text }) => (
          <article key={title} className="rounded-md border border-white/10 bg-white/[0.055] p-7">
            <Icon className="mb-7 h-7 w-7 text-blue-200" />
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-4 text-sm leading-7 text-white/58">{text}</p>
          </article>
        ))}
      </section>

      <section className="container pb-28">
        <h2 className="mb-10 text-3xl font-semibold">发展历程</h2>
        <div className="relative border-l border-white/12 pl-8">
          {timeline.map(({ year, text }) => (
            <div key={year} className="relative mb-10 last:mb-0">
              <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border border-blue-200 bg-blue-400 shadow-glow" />
              <p className="text-2xl font-semibold text-white">{year}</p>
              <p className="mt-3 max-w-2xl text-white/60">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
