import { Project } from "@prisma/client";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ProjectFormProps = {
  action: (formData: FormData) => Promise<void>;
  project?: Project;
};

export function ProjectForm({ action, project }: ProjectFormProps) {
  return (
    <form action={action} className="grid gap-6">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="项目名称" name="title" defaultValue={project?.title} />
        <Field label="Slug" name="slug" defaultValue={project?.slug} placeholder="project-slug" />
        <Field label="项目海报" name="poster" defaultValue={project?.poster} placeholder="https:// 或 /uploads/poster.jpg" />
        <Field label="视频地址" name="video" defaultValue={project?.video || ""} placeholder="MP4 / YouTube / Vimeo" />
        <Field label="项目类型" name="category" defaultValue={project?.category} />
        <Field
          label="发布时间"
          name="publishDate"
          type="date"
          defaultValue={project?.publishDate.toISOString().slice(0, 10)}
        />
        <Field label="导演" name="director" defaultValue={project?.director} />
        <Field label="制片" name="producer" defaultValue={project?.producer} />
        <Field label="AI工具" name="aiTools" defaultValue={project?.aiTools} />
        <Field label="时长" name="duration" defaultValue={project?.duration} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="description">项目简介</Label>
        <Textarea id="description" name="description" required defaultValue={project?.description} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="content">项目介绍</Label>
        <Textarea id="content" name="content" required className="min-h-56" defaultValue={project?.content} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="gallery">图片画廊</Label>
        <Textarea
          id="gallery"
          name="gallery"
          placeholder="每行一个图片地址"
          defaultValue={project?.gallery.join("\n")}
        />
      </div>
      <label className="flex items-center gap-3 text-sm text-white/72">
        <input
          type="checkbox"
          name="isPublished"
          defaultChecked={project?.isPublished ?? true}
          className="h-4 w-4 rounded border-white/20 bg-black"
        />
        发布项目
      </label>
      <Button type="submit" className="w-fit">
        <Save className="h-4 w-4" />
        保存项目
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  placeholder
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} required defaultValue={defaultValue} placeholder={placeholder} />
    </div>
  );
}
