"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Filter } from "lucide-react";
import { ProjectCard } from "@/components/site/project-card";
import { SectionHeading } from "@/components/site/section-heading";
import { useI18n } from "@/lib/i18n/provider";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const { t } = useI18n();
  const [activeTech, setActiveTech] = useState<string>("all");

  const techs = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((project) => {
      project.tech_stack.forEach((tech) => {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      });
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([tech]) => tech);
  }, [projects]);

  const filtered = useMemo(
    () =>
      activeTech === "all"
        ? projects
        : projects.filter((project) => project.tech_stack.includes(activeTech)),
    [activeTech, projects],
  );

  return (
    <section id="projects" className="section scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
          action={
            <span className="font-mono text-xs uppercase tracking-wider text-muted">
              {String(projects.length).padStart(2, "0")} {t.projects.count}
            </span>
          }
        />

        <div
          className="-mx-4 mb-8 flex items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label={t.projects.filterLabel}
        >
          <span className="mr-1 inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            <Filter className="size-3.5" aria-hidden="true" />
            Filter
          </span>
          <button
            type="button"
            onClick={() => setActiveTech("all")}
            aria-pressed={activeTech === "all"}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
              activeTech === "all"
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-surface text-muted hover:text-foreground",
            )}
          >
            {t.projects.all}
          </button>
          {techs.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setActiveTech(tech)}
              aria-pressed={activeTech === tech}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                activeTech === tech
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-surface text-muted hover:text-foreground",
              )}
            >
              {tech}
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.length > 0 ? (
            <motion.div
              key={activeTech}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="card p-8 text-center text-sm text-muted"
            >
              {t.projects.empty}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
