"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Globe,
  User,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/site/project-card";
import { ProjectCover } from "@/components/site/project-cover";
import { ProjectGallery } from "@/components/site/project-gallery";
import { useI18n } from "@/lib/i18n/provider";
import { projectText, type Project } from "@/lib/types";

export function ProjectDetail({
  project,
  others,
}: {
  project: Project;
  others: Project[];
}) {
  const { locale, t } = useI18n();
  const title = projectText(project, "title", locale);
  const summary = projectText(project, "summary", locale);
  const description = projectText(project, "description", locale);
  const role = projectText(project, "role", locale);
  const paragraphs = description
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="container-page py-6 sm:py-8 md:py-12">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t.project.back}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {project.period && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                <CalendarDays className="size-3" aria-hidden="true" />
                {project.period}
              </span>
            )}
            <span className="chip">{t.projects.eyebrow}</span>
          </div>

          <h1 className="mt-4 text-balance text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-3xl md:text-[2.6rem]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
            {summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.demo_url ? (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-primary"
              >
                <Globe className="size-4" aria-hidden="true" />
                {t.project.visitDemo}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="btn btn-ghost cursor-not-allowed opacity-60">
                <Globe className="size-4" aria-hidden="true" />
                {t.project.noDemo}
              </span>
            )}
            {project.repo_url ? (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-ghost"
              >
                <GithubIcon className="size-4" aria-hidden="true" />
                {t.project.viewRepo}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="btn btn-ghost cursor-not-allowed opacity-60">
                <GithubIcon className="size-4" aria-hidden="true" />
                {t.project.noRepo}
              </span>
            )}
          </div>
        </div>

        <aside className="card h-fit p-4 sm:p-5">
          <dl className="space-y-5">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {t.project.role}
              </dt>
              <dd className="mt-1 flex items-center gap-2 text-sm font-medium">
                <User className="size-3.5 text-accent" aria-hidden="true" />
                {role || "—"}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {t.project.period}
              </dt>
              <dd className="mt-1 text-sm font-medium">
                {project.period ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {t.project.tech}
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.tech_stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <ProjectCover
        project={project}
        priority
        sizes="(min-width: 1100px) 1100px, 100vw"
        className="mt-6 aspect-[4/3] w-full rounded-2xl border border-border sm:mt-8 sm:aspect-[16/9] md:mt-10"
      />

      <div className="mt-8 grid gap-8 sm:mt-10 sm:gap-10 lg:grid-cols-[1fr_280px]">
        <Reveal>
          <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            {locale === "id" ? "Tentang project" : "About the project"}
          </h2>
          {paragraphs.length > 0 ? (
            <div className="prose-copy mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              {t.project.noDescription}
            </p>
          )}
        </Reveal>

        <aside className="rounded-xl border border-dashed border-border p-4 sm:p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {t.project.links}
          </p>
          <div className="mt-3 space-y-2 text-sm">
            <p className="flex items-center justify-between gap-3">
              <span className="text-muted">{t.projects.demo}</span>
              <span className="max-w-[150px] truncate font-mono text-[11px]">
                {project.demo_url
                  ? locale === "id"
                    ? "Tersedia"
                    : "Available"
                  : "—"}
              </span>
            </p>
            <p className="flex items-center justify-between gap-3">
              <span className="text-muted">{t.projects.repo}</span>
              <span className="max-w-[150px] truncate font-mono text-[11px]">
                {project.repo_url
                  ? locale === "id"
                    ? "Tersedia"
                    : "Available"
                  : "—"}
              </span>
            </p>
          </div>
        </aside>
      </div>

      {project.gallery.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            {t.project.gallery}
          </h2>
          <ProjectGallery images={project.gallery} title={title} />
        </section>
      )}

      {others.length > 0 && (
        <section className="mt-12 sm:mt-16">
          <h2 className="mb-6 text-xl font-semibold tracking-tight">
            {t.project.other}
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others.slice(0, 3).map((other) => (
              <ProjectCard key={other.id} project={other} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
