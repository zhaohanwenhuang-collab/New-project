import { prisma } from "@/lib/prisma";

export const defaultSiteSettings = {
  id: "site",
  siteName: "AI Film Studio",
  seoTitle: "AI影视制作公司官网",
  seoDescription: "电影级AI影视制作公司官网，展示AI电影预告、AI短剧、AI动画、品牌宣传片与视觉特效作品。",
  ogImage: "/og-image.jpg",
  heroKicker: "AI Native Film Production",
  heroTitle: "用AI重塑影视创作",
  heroSubtitle: "AI Film Studio · Cinematic Storytelling Powered by Artificial Intelligence",
  heroVideo: "https://cdn.coverr.co/videos/coverr-filming-with-a-camera-1561/1080p.mp4",
  heroPoster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2200&auto=format&fit=crop",
  primaryButtonText: "查看作品",
  secondaryButtonText: "联系我们",
  contactPhone: "+86 400-888-2026",
  contactEmail: "hello@aifilm.studio",
  contactAddress: "上海市徐汇区AI影像产业园",
  wechatText: "请替换 public/wechat-qr.png 为正式二维码",
  aboutIntro: "告诉我们你的项目类型、目标受众、预算与周期，我们会基于AI影视工作流给出创作方案。"
};

export type SiteSettings = typeof defaultSiteSettings;

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const settings = await prisma.siteSetting.upsert({
      where: { id: "site" },
      update: {},
      create: defaultSiteSettings
    });

    return { ...defaultSiteSettings, ...settings };
  } catch {
    return defaultSiteSettings;
  }
}
