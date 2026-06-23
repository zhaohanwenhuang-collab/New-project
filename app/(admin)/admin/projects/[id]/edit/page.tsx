import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/project-form";
import { UploadPanel } from "@/components/admin/upload-panel";
import { updateProjectAction } from "@/lib/actions/projects";
import { prisma } from "@/lib/prisma";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: PageProps) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) notFound();

  return (
    <div className="grid gap-8">
      <div>
        <p className="kicker mb-3">Edit</p>
        <h1 className="text-3xl font-semibold md:text-5xl">编辑项目</h1>
      </div>
      <UploadPanel />
      <ProjectForm action={updateProjectAction.bind(null, project.id)} project={project} />
    </div>
  );
}
