import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/site/project-detail";
import {
  getProjectBySlug,
  getPublishedProjects,
} from "@/lib/data/projects";
import { getLocale } from "@/lib/i18n/server";
import { projectText } from "@/lib/types";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project tidak ditemukan" };
  }

  const locale = await getLocale();
  const title = projectText(project, "title", locale);
  const summary = projectText(project, "summary", locale);

  return {
    title,
    description: summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title,
      description: summary,
      url: `/projects/${project.slug}`,
      images: project.cover_image ? [{ url: project.cover_image }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const projects = await getPublishedProjects();
  const others = projects.filter((item) => item.id !== project.id);

  return <ProjectDetail project={project} others={others} />;
}
