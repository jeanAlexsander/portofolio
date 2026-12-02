"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { BriefcaseBusiness, GraduationCap, Users } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { experiences, type ExperienceType } from "@/data/profile";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const typeIcon: Record<ExperienceType, typeof BriefcaseBusiness> = {
  work: BriefcaseBusiness,
  internship: GraduationCap,
  activity: Users,
};

const typeColor: Record<ExperienceType, string> = {
  work: "bg-accent-soft text-accent",
  internship: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  activity: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

export function Experience() {
  const { t, pick } = useI18n();
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="section scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        <div ref={containerRef} className="relative mx-auto max-w-3xl">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-border"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduceMotion ? 1 : scaleY }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent"
          />

          <ol className="space-y-6 sm:space-y-8">
            {experiences.map((experience) => {
              const Icon = typeIcon[experience.type];
              return (
                <li key={experience.id} className="relative pl-7 sm:pl-9 md:pl-11">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-5 flex size-[15px] items-center justify-center rounded-full border-2 border-accent bg-background"
                  >
                    <span className="size-1.5 rounded-full bg-accent" />
                  </span>

                  <Reveal y={18}>
                    <div className="card p-4 sm:p-5 md:p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider",
                            typeColor[experience.type],
                          )}
                        >
                          <Icon className="size-3" aria-hidden="true" />
                          {t.experience[experience.type]}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          {pick(experience.period)}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-semibold tracking-tight md:text-[17px]">
                        {pick(experience.role)}
                      </h3>
                      <p className="mt-0.5 text-sm text-accent">
                        {experience.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {pick(experience.description)}
                      </p>

                      {experience.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {experience.tags.map((tag) => (
                            <span key={tag} className="chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
