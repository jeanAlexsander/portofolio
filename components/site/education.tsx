"use client";

import { Award, GraduationCap, Languages } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import {
  certifications,
  education,
  spokenLanguages,
} from "@/data/profile";
import { useI18n } from "@/lib/i18n/provider";

export function Education() {
  const { t, pick } = useI18n();

  return (
    <section id="education" className="section scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={t.education.eyebrow}
          title={t.education.title}
          subtitle={t.education.subtitle}
        />

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="h-full">
            <div className="card flex h-full flex-col p-5 sm:p-6 md:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                  {pick(education.period)}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight">
                {pick(education.degree)}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent">
                {education.school}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {pick(education.faculty)}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-border bg-surface-2/60 px-4 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {t.education.gpa}
                </span>
                <span className="text-lg font-semibold tracking-tight">
                  {pick(education.gpa)}
                </span>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {t.education.courses}
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {education.courses.map((course) => (
                    <li key={course.id} className="chip">
                      {pick(course)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={0.05}>
              <div className="card p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Award className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight">
                    {t.education.certifications}
                  </h3>
                </div>

                <ul className="mt-4 divide-y divide-border">
                  {certifications.map((certification) => (
                    <li
                      key={certification.title}
                      className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 py-3 first:pt-0 last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-medium leading-snug">
                          {certification.title}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">
                          {certification.issuer}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted">
                        {pick(certification.period)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Languages className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight">
                    {t.education.languages}
                  </h3>
                </div>

                <ul className="mt-4 space-y-3">
                  {spokenLanguages.map((language) => (
                    <li
                      key={language.name.id}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="font-medium">{pick(language.name)}</span>
                      <span className="text-xs text-muted">
                        {language.level === "native"
                          ? t.education.native
                          : t.education.professional}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
