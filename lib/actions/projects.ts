"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

const projectSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  poster: z.string().min(1),
  video: z.string().optional(),
  description: z.string().min(1),
  content: z.string().min(1),
  category: z.string().min(1),
  publishDate: z.string().min(1),
  gallery: z.string().optional(),
  director: z.string().min(1),
  producer: z.string().min(1),
  aiTools: z.string().min(1),
  duration: z.string().min(1),
  isPublished: z.string().optional()
});

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

function parseProject(formData: FormData) {
  const parsed = projectSchema.parse(Object.fromEntries(formData));
  return {
    ...parsed,
    slug: slugify(parsed.slug),
    video: parsed.video || null,
    publishDate: new Date(parsed.publishDate),
    gallery: parsed.gallery
      ? parsed.gallery
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean)
      : [],
    isPublished: parsed.isPublished === "on"
  };
}

export async function createProjectAction(formData: FormData) {
  await requireAdmin();
  const data = parseProject(formData);
  await prisma.project.create({ data });
  revalidatePath("/");
  revalidatePath("/projects");
  redirect("/admin/projects");
}

export async function updateProjectAction(id: string, formData: FormData) {
  await requireAdmin();
  const data = parseProject(formData);
  await prisma.project.update({ where: { id }, data });
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${data.slug}`);
  redirect("/admin/projects");
}

export async function deleteProjectAction(id: string) {
  await requireAdmin();
  await prisma.project.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/projects");
}

export async function togglePublishAction(id: string, isPublished: boolean) {
  await requireAdmin();
  await prisma.project.update({ where: { id }, data: { isPublished } });
  revalidatePath("/");
  revalidatePath("/projects");
}
