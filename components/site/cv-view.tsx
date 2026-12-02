"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import {
  certifications,
  education,
  experiences,
  profile,
  skillGroups,
  spokenLanguages,
} from "@/data/profile";
import { useI18n } from "@/lib/i18n/provider";
import { siteConfig } from "@/lib/site-config";

export function CvView() {
  const { t, pick } = useI18n();

  return (
    <div className="container-page py-6 print-page sm:py-8 print:py-0">
      <div className="no-print mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="btn btn-ghost w-full sm:w-auto">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.cv.back}
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-muted md:block">{t.cv.note}</span>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-primary w-full sm:w-auto"
          >
            <Printer className="size-4" aria-hidden="true" />
            {t.cv.print}
          </button>
        </div>
      </div>

      <article className="card mx-auto max-w-4xl p-4 sm:p-7 md:p-10 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        <header className="border-b border-border pb-6 print:border-neutral-300">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted print:text-neutral-500">
            {t.cv.eyebrow}
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-accent print:text-neutral-700">
            {pick(profile.role)}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 break-words font-mono text-[11px] text-muted print:text-neutral-600">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <span aria-hidden="true" className="print:hidden">
              ·
            </span>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              {siteConfig.linkedinLabel}
            </a>
            <span aria-hidden="true" className="print:hidden">
              ·
            </span>
            <a href={siteConfig.github} target="_blank" rel="noreferrer">
              {siteConfig.githubLabel}
            </a>
            {siteConfig.phone && (
              <>
                <span aria-hidden="true" className="print:hidden">
                  ·
                </span>
                <span>{siteConfig.phoneDisplay}</span>
              </>
            )}
          </div>
        </header>

        <section className="print-avoid-break mt-6">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent print:text-neutral-500">
            {t.cv.profile}
          </h2>
          <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted print:text-neutral-700">
            {profile.summary.map((paragraph) => (
              <p key={paragraph.id}>{pick(paragraph)}</p>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent print:text-neutral-500">
            {t.cv.experience}
          </h2>
          <div className="mt-3 space-y-5">
            {experiences.map((experience) => (
              <div
                key={experience.id}
                className="print-avoid-break border-l-2 border-border pl-4 print:border-neutral-300"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold">
                    {pick(experience.role)}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted print:text-neutral-500">
                    {pick(experience.period)}
                  </span>
                </div>
                <p className="text-xs font-medium text-accent print:text-neutral-600">
                  {experience.organization}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted print:text-neutral-700">
                  {pick(experience.description)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="print-avoid-break mt-7">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent print:text-neutral-500">
            {t.cv.education}
          </h2>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold">{pick(education.degree)}</h3>
              <p className="text-xs text-muted print:text-neutral-600">
                {education.school} — {pick(education.faculty)}
              </p>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted print:text-neutral-500">
              {pick(education.period)}
            </span>
          </div>
          <p className="mt-2 text-sm">
            <span className="font-medium">{t.cv.gpa}:</span>{" "}
            <span className="text-muted print:text-neutral-700">
              {pick(education.gpa)}
            </span>
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted print:text-neutral-600">
            <span className="font-medium text-foreground print:text-neutral-800">
              {t.cv.courses}:
            </span>{" "}
            {education.courses.map((course) => pick(course)).join(", ")}
          </p>
        </section>

        <section className="print-avoid-break mt-7">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent print:text-neutral-500">
            {t.cv.skills}
          </h2>
          <dl className="mt-3 space-y-1.5 text-sm">
            {skillGroups.map((group) => (
              <div
                key={group.key}
                className="flex flex-col gap-0.5 sm:flex-row sm:gap-2"
              >
                <dt className="w-auto shrink-0 text-xs font-medium text-muted sm:w-28 print:text-neutral-600">
                  {t.skills.groups[group.key]}
                </dt>
                <dd className="text-muted print:text-neutral-700">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          <section className="print-avoid-break">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent print:text-neutral-500">
              {t.cv.certifications}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {certifications.map((certification) => (
                <li key={certification.title}>
                  <p className="font-medium">{certification.title}</p>
                  <p className="text-xs text-muted print:text-neutral-600">
                    {certification.issuer} · {pick(certification.period)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="print-avoid-break">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent print:text-neutral-500">
              {t.cv.languages}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {spokenLanguages.map((language) => (
                <li
                  key={language.name.id}
                  className="flex items-baseline justify-between gap-3"
                >
                  <span className="font-medium">{pick(language.name)}</span>
                  <span className="text-xs text-muted print:text-neutral-600">
                    {language.level === "native"
                      ? t.education.native
                      : t.education.professional}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
