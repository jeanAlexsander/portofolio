"use client";

import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import { ProjectCover } from "@/components/site/project-cover";
import { useI18n } from "@/lib/i18n/provider";
import { projectText, type Project } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const { locale, t } = useI18n();
  const title = projectText(project, "title", locale);
  const summary = projectText(project, "summary", locale);

  return (
    <article
      className={cn(
        "group card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]",
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
        aria-label={`${t.projects.detail}: ${title}`}
      >
        <ProjectCover
          project={project}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full bg-background/85 text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-accent"
            >
              {title}
            </Link>
          </h3>
          {project.period && (
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted">
              {project.period}
            </span>
          )}
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-muted">
          {summary}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {project.tech_stack.slice(0, 4).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
          {project.tech_stack.length > 4 && (
            <span className="chip">+{project.tech_stack.length - 4}</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs font-medium">
          {project.demo_url ? (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent"
            >
              <Globe className="size-3.5" aria-hidden="true" />
              {t.projects.demo}
            </a>
          ) : null}
          {project.repo_url ? (
            <a
              href={project.repo_url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent"
            >
              <GithubIcon className="size-3.5" aria-hidden="true" />
              {t.projects.repo}
            </a>
          ) : null}
          <Link
            href={`/projects/${project.slug}`}
            className="ml-auto inline-flex items-center gap-1 text-accent"
          >
            {t.projects.detail}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
