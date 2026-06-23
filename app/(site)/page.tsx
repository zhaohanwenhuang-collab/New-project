import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/site/hero";
import { ProjectGrid } from "@/components/site/project-grid";
import { ServiceCards } from "@/components/site/service-cards";
import { Button } from "@/components/ui/button";
import { getFeaturedProjects } from "@/lib/projects";
import { getSiteSettings } from "@/lib/settings";

export const revalidate = 120;

export default async function HomePage() {
  const [projects, settings] = await Promise.all([getFeaturedProjects(4), getSiteSettings()]);

  return (
    <main>
      <Hero settings={settings} />
      <ServiceCards />
      <section className="section-shell" id="projects">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker mb-4">Selected Works</p>
            <h2 className="text-3xl font-semibold md:text-5xl">代表作品</h2>
          </div>
          <Button asChild variant="secondary">
            <Link href="/projects">
              全部作品 <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <ProjectGrid projects={projects} />
      </section>
    </main>
  );
}
