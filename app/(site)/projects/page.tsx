import type { Metadata } from "next";
import { ProjectGrid } from "@/components/site/project-grid";
import { getPublishedProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "作品案例",
  description: "浏览AI电影预告、AI科幻短剧、品牌宣传片、动画与视觉特效项目。"
};

export const revalidate = 120;

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <main className="pt-24">
      <section className="section-shell">
        <div className="mb-12 max-w-3xl">
          <p className="kicker mb-4">Projects</p>
          <h1 className="text-4xl font-semibold md:text-6xl">作品案例</h1>
          <p className="mt-5 text-base leading-8 text-white/62">
            以电影海报式陈列呈现AI影像项目，从历史幻想到科幻短剧，从品牌叙事到高概念视觉实验。
          </p>
        </div>
        <ProjectGrid projects={projects} />
      </section>
    </main>
  );
}
