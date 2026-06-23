"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  Bot,
  Film,
  Layers3,
  Sparkles,
  WandSparkles
} from "lucide-react";

const services = [
  { title: "AI电影制作", icon: Film, text: "从剧本视觉化、分镜、镜头生成到预告剪辑，构建完整AI电影生产流程。" },
  { title: "AI广告创作", icon: Sparkles, text: "为品牌打造具备电影质感的高转化宣传影像与社媒短片。" },
  { title: "AI动画制作", icon: Layers3, text: "融合角色设定、场景生成、动作镜头与后期合成，提升动画制作效率。" },
  { title: "AI角色设计", icon: Bot, text: "建立高一致性角色视觉资产，支持海报、短片、系列内容持续生产。" },
  { title: "AI视觉特效", icon: WandSparkles, text: "为科幻、历史、奇幻项目提供风格化视觉特效与镜头增强。" },
  { title: "AI品牌宣传片", icon: BadgeCheck, text: "以叙事策略与AI影像能力，将企业品牌转化为可感知的视觉故事。" }
];

export function ServiceCards() {
  return (
    <section className="section-shell" id="about">
      <div className="mb-12 max-w-3xl">
        <p className="kicker mb-4">About Us</p>
        <h2 className="text-3xl font-semibold md:text-5xl">关于我们</h2>
        <p className="mt-5 text-base leading-8 text-white/62">
          我们是一家面向未来的AI影视制作公司，将导演思维、品牌策略、生成式AI与后期工业流程融合，帮助客户以更短周期完成更具冲击力的影像表达。
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: index * 0.05, duration: 0.55 }}
            whileHover={{ y: -8 }}
            className="group rounded-md border border-white/10 bg-white/[0.055] p-7 transition duration-300 hover:border-blue-300/60 hover:shadow-glow"
          >
            <service.icon className="mb-8 h-8 w-8 text-blue-200 transition group-hover:text-violet-200" />
            <h3 className="text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-4 text-sm leading-7 text-white/58">{service.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
