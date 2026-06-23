CREATE TABLE "SiteSetting" (
    "id" TEXT NOT NULL DEFAULT 'site',
    "siteName" TEXT NOT NULL DEFAULT 'AI Film Studio',
    "seoTitle" TEXT NOT NULL DEFAULT 'AI影视制作公司官网',
    "seoDescription" TEXT NOT NULL DEFAULT '电影级AI影视制作公司官网，展示AI电影预告、AI短剧、AI动画、品牌宣传片与视觉特效作品。',
    "ogImage" TEXT NOT NULL DEFAULT '/og-image.jpg',
    "heroKicker" TEXT NOT NULL DEFAULT 'AI Native Film Production',
    "heroTitle" TEXT NOT NULL DEFAULT '用AI重塑影视创作',
    "heroSubtitle" TEXT NOT NULL DEFAULT 'AI Film Studio · Cinematic Storytelling Powered by Artificial Intelligence',
    "heroVideo" TEXT NOT NULL DEFAULT 'https://cdn.coverr.co/videos/coverr-filming-with-a-camera-1561/1080p.mp4',
    "heroPoster" TEXT NOT NULL DEFAULT 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2200&auto=format&fit=crop',
    "primaryButtonText" TEXT NOT NULL DEFAULT '查看作品',
    "secondaryButtonText" TEXT NOT NULL DEFAULT '联系我们',
    "contactPhone" TEXT NOT NULL DEFAULT '+86 400-888-2026',
    "contactEmail" TEXT NOT NULL DEFAULT 'hello@aifilm.studio',
    "contactAddress" TEXT NOT NULL DEFAULT '上海市徐汇区AI影像产业园',
    "wechatText" TEXT NOT NULL DEFAULT '请替换 public/wechat-qr.png 为正式二维码',
    "aboutIntro" TEXT NOT NULL DEFAULT '告诉我们你的项目类型、目标受众、预算与周期，我们会基于AI影视工作流给出创作方案。',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteSetting_pkey" PRIMARY KEY ("id")
);

INSERT INTO "SiteSetting" ("id", "updatedAt")
VALUES ('site', CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;
