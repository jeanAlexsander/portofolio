"use client";

import { Code2, Database, Layers, Wrench } from "lucide-react";
import { RevealItem, RevealList } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { skillGroups, type SkillGroupKey } from "@/data/profile";
import { useI18n } from "@/lib/i18n/provider";

const icons: Record<SkillGroupKey, typeof Code2> = {
  languages: Code2,
  frameworks: Layers,
  databases: Database,
  tools: Wrench,
};

export function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className="section scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />

        <RevealList className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {skillGroups.map((group) => {
            const Icon = icons[group.key];
            return (
              <RevealItem key={group.key} className="h-full">
                <div className="card group h-full p-4 transition-colors hover:border-accent/40 sm:p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-semibold tracking-tight">
                    {t.skills.groups[group.key]}
                  </h3>

                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            );
          })}
        </RevealList>
      </div>
    </section>
  );
}
