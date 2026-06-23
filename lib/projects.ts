import { prisma } from "@/lib/prisma";
import { sampleProjects } from "@/lib/sample-projects";

export async function getPublishedProjects() {
  try {
    return await prisma.project.findMany({
      where: { isPublished: true },
      orderBy: { publishDate: "desc" }
    });
  } catch {
    return sampleProjects;
  }
}

export async function getFeaturedProjects(limit = 4) {
  try {
    return await prisma.project.findMany({
      where: { isPublished: true },
      orderBy: { publishDate: "desc" },
      take: limit
    });
  } catch {
    return sampleProjects.slice(0, limit);
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    return await prisma.project.findUnique({
      where: { slug }
    });
  } catch {
    return sampleProjects.find((project) => project.slug === slug) ?? null;
  }
}
