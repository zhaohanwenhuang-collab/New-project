import type { Project } from "@prisma/client";

const now = new Date("2026-06-18");

export const sampleProjects: Project[] = [
  {
    id: "sample-1",
    title: "大明劫：天启",
    slug: "damingjie-tianqi",
    poster:
      "https://images.unsplash.com/photo-1579547621706-1a9c79d5c9f1?q=80&w=1200&auto=format&fit=crop",
    video: "https://cdn.coverr.co/videos/coverr-film-clapperboard-3337/1080p.mp4",
    description:
      "以明末天启年间为背景，将历史悬疑、宫廷权谋与灾变奇观融合的AI电影预告片。",
    content:
      "项目背景\n以天启年间的宫廷危机和民间异象为叙事起点，构建兼具历史厚重感与灾变想象力的预告片。\n\n创作理念\n我们希望用AI重建古代东方影像的纹理，让宏大历史题材拥有更自由的视觉调度。\n\n制作流程\n团队完成文本策划、风格板、角色一致性设计、分镜生成、镜头筛选、AI视频生成、剪辑调色与声音设计。\n\nAI技术应用\n使用图像生成、视频生成、角色LoRA、风格参考、画面修复与超分辨率流程。\n\n项目成果\n形成一支高完成度AI电影预告片，并沉淀历史题材AI影像生产模板。",
    category: "AI电影预告片",
    publishDate: new Date("2026-03-12"),
    gallery: [
      "https://images.unsplash.com/photo-1579547621706-1a9c79d5c9f1?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200&auto=format&fit=crop"
    ],
    director: "沈亦舟",
    producer: "AI Film Studio",
    aiTools: "Midjourney, Runway, Kling, ComfyUI, DaVinci Resolve",
    duration: "02:18",
    isPublished: true,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "sample-2",
    title: "忠魂镇北",
    slug: "zhonghun-zhenbei",
    poster:
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=1200&auto=format&fit=crop",
    video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    description:
      "一部发生在极寒边境要塞的AI科幻短剧，讲述人类记忆、机器守卫与文明边界。",
    content:
      "项目背景\n故事设定于未来边境军事要塞，主角在AI防御系统中发现被封存的战时记忆。\n\n创作理念\n以冷峻科幻影像表达忠诚、牺牲和身份认同，将东方英雄叙事转译为未来类型片。\n\n制作流程\n从世界观设定、角色概念、场景资产、镜头分镜到短剧预告剪辑均使用AI辅助完成。\n\nAI技术应用\n使用多模态生成、镜头运动控制、虚拟布光、AI音色设计与后期合成。\n\n项目成果\n完成短剧试播集视觉包、预告片和平台招商物料。",
    category: "AI科幻短剧",
    publishDate: new Date("2026-04-08"),
    gallery: [
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579547621706-1a9c79d5c9f1?q=80&w=1200&auto=format&fit=crop"
    ],
    director: "林北辰",
    producer: "北境影像计划",
    aiTools: "Runway, Pika, Midjourney, ElevenLabs, After Effects",
    duration: "12:40",
    isPublished: true,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "sample-3",
    title: "Neon Genesis Brand Film",
    slug: "neon-genesis-brand-film",
    poster:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
    video: "https://player.vimeo.com/video/76979871",
    description:
      "为科技品牌打造的未来都市宣传片，以霓虹、玻璃、机械纹理构建高端产品叙事。",
    content:
      "项目背景\n面向新品发布会与线上传播，建立品牌未来感视觉语言。\n\n创作理念\n把产品从参数表转化为城市级体验，用电影镜头呈现技术带来的生活秩序变化。\n\n制作流程\n完成品牌调性分析、脚本文案、AI场景生成、产品合成、动态镜头与声音包装。\n\nAI技术应用\n图像生成、视频生成、产品抠像合成、镜头补帧和智能调色。\n\n项目成果\n交付主宣传片、社媒竖版短片和发布会背景影像。",
    category: "AI品牌宣传片",
    publishDate: new Date("2026-05-16"),
    gallery: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200&auto=format&fit=crop"
    ],
    director: "Mira Chen",
    producer: "AI Film Studio",
    aiTools: "Midjourney, Stable Diffusion, Runway, Premiere Pro",
    duration: "01:45",
    isPublished: true,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "sample-4",
    title: "After Moon Animation",
    slug: "after-moon-animation",
    poster:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200&auto=format&fit=crop",
    video: null,
    description:
      "月面生态幻想动画短片，探索AI动画在角色表演、场景气氛与连续镜头上的可能性。",
    content:
      "项目背景\n短片围绕月面基地中最后一位植物培育员展开。\n\n创作理念\n使用柔和而克制的科幻美术风格，让AI动画服务人物情绪，而不是只展示奇观。\n\n制作流程\n角色设定、关键帧、场景概念、镜头运动和后期合成以模块化方式推进。\n\nAI技术应用\n角色一致性、关键帧插值、场景扩图、动作参考与风格迁移。\n\n项目成果\n完成动画概念预告、角色设定集和视觉开发样片。",
    category: "AI动画制作",
    publishDate: new Date("2026-01-22"),
    gallery: [
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579547621706-1a9c79d5c9f1?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
    ],
    director: "周望",
    producer: "AI Film Studio",
    aiTools: "ComfyUI, AnimateDiff, Blender, After Effects",
    duration: "04:30",
    isPublished: true,
    createdAt: now,
    updatedAt: now
  }
];
