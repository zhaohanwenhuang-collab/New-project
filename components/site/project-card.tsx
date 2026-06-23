"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type ProjectCardProps = {
  project: {
    title: string;
    slug: string;
    poster: string;
    category: string;
    description: string;
  };
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      className="poster-card group relative overflow-hidden rounded-md border border-white/10 bg-white/[0.055]"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      whileHover={{ y: -8, rotateX: 1.6 }}
    >
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={project.poster}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/16 to-transparent opacity-80" />
          <div className="absolute inset-y-0 left-[-55%] hidden w-1/3 bg-white/20 blur-xl group-hover:block group-hover:animate-scan" />
          <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs text-white backdrop-blur-md">
              查看详情 <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </div>
        <div className="p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-blue-200">
            {project.category}
          </p>
          <h3 className="mt-3 text-xl font-semibold text-white">{project.title}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/56">
            {project.description}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
