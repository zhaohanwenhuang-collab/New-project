import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LightboxGallery } from "@/components/site/lightbox-gallery";
import { VideoPlayer } from "@/components/site/video-player";
import { getProjectBySlug, getPublishedProjects } from "@/lib/projects";
import { absoluteUrl, formatDate } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 120;

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      url: absoluteUrl(`/projects/${project.slug}`),
      images: [project.poster],
      type: "article"
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.poster]
    }
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project || !project.isPublished) notFound();

  const info = [
    ["导演", project.director],
    ["制片", project.producer],
    ["AI工具", project.aiTools],
    ["时长", project.duration],
    ["类型", project.category],
    ["发布时间", formatDate(project.publishDate)]
  ];

  return (
    <main className="pt-20">
      <section className="relative min-h-[72svh] overflow-hidden">
        <Image
          src={project.poster}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-black/55 to-black/30" />
        <div className="container relative z-10 flex min-h-[72svh] items-end pb-16">
          <div className="max-w-4xl">
            <p className="kicker mb-4">{project.category}</p>
            <h1 className="text-balance text-5xl font-semibold md:text-7xl">
              {project.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/68">
              {project.description}
            </p>
            <p className="mt-5 text-sm text-white/45">
              发布于 {formatDate(project.publishDate)}
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell grid gap-14">
        <VideoPlayer src={project.video} poster={project.poster} />

        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <article className="max-w-none">
            <h2 className="text-3xl font-semibold">项目介绍</h2>
            <div className="mt-6 whitespace-pre-line text-base leading-8 text-white/66">
              {project.content}
            </div>
          </article>
          <aside className="h-fit rounded-md border border-white/10 bg-white/[0.055] p-6">
            <h2 className="mb-5 text-xl font-semibold">项目信息</h2>
            <dl className="grid gap-4">
              {info.map(([label, value]) => (
                <div key={label} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                  <dt className="text-xs uppercase tracking-[0.22em] text-white/38">{label}</dt>
                  <dd className="mt-2 text-sm text-white/78">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div>
          <h2 className="mb-6 text-3xl font-semibold">图片画廊</h2>
          <LightboxGallery images={project.gallery} />
        </div>
      </section>
    </main>
  );
}
