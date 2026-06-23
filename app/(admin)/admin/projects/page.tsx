import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import { ProjectActions } from "@/components/admin/project-actions";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { publishDate: "desc" } });

  return (
    <div className="grid gap-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="kicker mb-3">Projects</p>
          <h1 className="text-3xl font-semibold md:text-5xl">项目管理</h1>
        </div>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="h-4 w-4" /> 新建项目
          </Link>
        </Button>
      </div>
      <div className="overflow-x-auto rounded-md border border-white/10">
        <div className="grid min-w-[860px] grid-cols-[90px_1fr_150px_120px_260px] bg-white/[0.06] px-4 py-3 text-sm text-white/52">
          <span>海报</span><span>项目</span><span>类型</span><span>状态</span><span>操作</span>
        </div>
        {projects.map((project) => (
          <div key={project.id} className="grid min-w-[860px] grid-cols-[90px_1fr_150px_120px_260px] items-center border-t border-white/10 px-4 py-4">
            <div className="relative h-20 w-14 overflow-hidden rounded border border-white/10">
              <Image src={project.poster} alt={project.title} fill sizes="56px" className="object-cover" />
            </div>
            <div>
              <p className="font-semibold">{project.title}</p>
              <p className="mt-1 text-sm text-white/45">{formatDate(project.publishDate)}</p>
            </div>
            <span className="text-sm text-white/62">{project.category}</span>
            <span className={project.isPublished ? "text-blue-200" : "text-white/38"}>
              {project.isPublished ? "已发布" : "草稿"}
            </span>
            <ProjectActions id={project.id} slug={project.slug} isPublished={project.isPublished} />
          </div>
        ))}
      </div>
    </div>
  );
}
