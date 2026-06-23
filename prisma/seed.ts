import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const poster1 =
  "https://images.unsplash.com/photo-1579547621706-1a9c79d5c9f1?q=80&w=1200&auto=format&fit=crop";
const poster2 =
  "https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=1200&auto=format&fit=crop";
const poster3 =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop";
const poster4 =
  "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200&auto=format&fit=crop";

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@aifilm.studio";
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash, role: "ADMIN", name: "Studio Admin" },
    create: { email, passwordHash, role: "ADMIN", name: "Studio Admin" }
  });

  await prisma.siteSetting.upsert({
    where: { id: "site" },
    update: {},
    create: {
      id: "site",
      siteName: "AI Film Studio",
      seoTitle: "AI影视制作公司官网",
      seoDescription: "电影级AI影视制作公司官网，展示AI电影预告、AI短剧、AI动画、品牌宣传片与视觉特效作品。",
      ogImage: "/og-image.jpg",
      heroKicker: "AI Native Film Production",
      heroTitle: "用AI重塑影视创作",
      heroSubtitle: "AI Film Studio · Cinematic Storytelling Powered by Artificial Intelligence",
      heroVideo: "https://cdn.coverr.co/videos/coverr-filming-with-a-camera-1561/1080p.mp4",
      heroPoster:
        "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2200&auto=format&fit=crop",
      primaryButtonText: "查看作品",
      secondaryButtonText: "联系我们",
      contactPhone: "+86 400-888-2026",
      contactEmail: "hello@aifilm.studio",
      contactAddress: "上海市徐汇区AI影像产业园",
      wechatText: "请替换 public/wechat-qr.png 为正式二维码",
      aboutIntro: "告诉我们你的项目类型、目标受众、预算与周期，我们会基于AI影视工作流给出创作方案。"
    }
  });

  const projects = [
    {
      title: "Daming Calamity: Tianqi",
      slug: "daming-calamity-tianqi",
      poster: poster1,
      video: "https://cdn.coverr.co/videos/coverr-film-clapperboard-3337/1080p.mp4",
      description:
        "An AI film trailer set in the late Ming dynasty, blending historical suspense, palace intrigue, and disaster spectacle.",
      content:
        "Project Background\nThe story begins during the Tianqi era, using court tension and strange folk events as the dramatic engine.\n\nCreative Concept\nThe goal is to rebuild the texture of ancient Chinese cinema with AI-assisted visual development.\n\nProduction Workflow\nThe team developed the script, mood board, character consistency, shot generation, editing, color, and sound design.\n\nAI Application\nImage generation, video generation, character LoRA workflows, reference styling, restoration, and upscaling were used.\n\nResult\nA polished AI trailer and a reusable workflow for historical cinematic projects.",
      category: "AI Film Trailer",
      publishDate: new Date("2026-03-12"),
      gallery: [poster1, poster3, poster4],
      director: "Studio Director",
      producer: "AI Film Studio",
      aiTools: "Midjourney, Runway, Kling, ComfyUI, DaVinci Resolve",
      duration: "02:18",
      isPublished: true
    },
    {
      title: "Northern Sentinel",
      slug: "northern-sentinel",
      poster: poster2,
      video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description:
        "An AI sci-fi short drama about human memory, machine guardians, and the edge of civilization.",
      content:
        "Project Background\nThe story is set in a frozen border fortress where an AI defense system keeps archived wartime memories.\n\nCreative Concept\nA restrained sci-fi tone translates loyalty, sacrifice, and identity into a future-facing visual language.\n\nProduction Workflow\nWorldbuilding, character concepts, scene assets, shot design, and trailer editing were assisted by AI tools.\n\nAI Application\nMultimodal generation, camera motion control, virtual lighting, AI sound design, and compositing were used.\n\nResult\nThe team delivered a pilot visual package, trailer, and pitch assets.",
      category: "AI Sci-Fi Short",
      publishDate: new Date("2026-04-08"),
      gallery: [poster2, poster4, poster1],
      director: "Lin Bei",
      producer: "AI Film Studio",
      aiTools: "Runway, Pika, Midjourney, ElevenLabs, After Effects",
      duration: "12:40",
      isPublished: true
    }
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
