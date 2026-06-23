import { ProjectForm } from "@/components/admin/project-form";
import { UploadPanel } from "@/components/admin/upload-panel";
import { createProjectAction } from "@/lib/actions/projects";

export default function NewProjectPage() {
  return (
    <div className="grid gap-8">
      <div>
        <p className="kicker mb-3">Create</p>
        <h1 className="text-3xl font-semibold md:text-5xl">新建项目</h1>
      </div>
      <UploadPanel />
      <ProjectForm action={createProjectAction} />
    </div>
  );
}
