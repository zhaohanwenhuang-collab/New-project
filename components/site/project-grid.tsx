import { ProjectCard } from "@/components/site/project-card";

type Project = {
  title: string;
  slug: string;
  poster: string;
  category: string;
  description: string;
};

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
