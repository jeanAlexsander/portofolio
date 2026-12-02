"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { CountUp } from "@/components/motion/count-up";
import { Reveal, RevealItem, RevealList } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { profile } from "@/data/profile";
import { useI18n } from "@/lib/i18n/provider";
import { siteConfig } from "@/lib/site-config";

export function About() {
  const { t, locale, pick } = useI18n();

  const stats = [
    { value: profile.stats.gpa, decimals: 2, label: t.about.stats.gpa },
    { value: profile.stats.projects, decimals: 0, label: t.about.stats.projects },
    {
      value: profile.stats.experience,
      decimals: 0,
      label: t.about.stats.experience,
    },
    {
      value: profile.stats.certifications,
      decimals: 0,
      label: t.about.stats.certifications,
    },
  ];

  return (
    <section id="about" className="section scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div className="prose-copy max-w-2xl text-[15px] leading-relaxed text-muted">
              {profile.summary.map((paragraph) => (
                <p key={paragraph.id}>{pick(paragraph)}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={siteConfig.cvPath} className="btn btn-ghost">
                <Download className="size-4" aria-hidden="true" />
                {t.about.downloadHint}
              </Link>
              <Link href="#contact" className="btn btn-ghost group">
                {t.hero.contactMe}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-8 rounded-xl border border-border bg-surface-2/60 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {locale === "id" ? "Fokus saat ini" : "Current focus"}
              </p>
              <p className="mt-2 text-sm leading-relaxed">
                {locale === "id"
                  ? "Full-stack web development dengan Next.js, TypeScript, dan Supabase — dari desain antarmuka sampai data."
                  : "Full-stack web development with Next.js, TypeScript, and Supabase — from interface design to data."}
              </p>
            </div>
          </Reveal>

          <RevealList className="grid grid-cols-2 gap-3 self-start sm:gap-4">
            {stats.map((stat) => (
              <RevealItem key={stat.label}>
                <div className="card h-full p-4 sm:p-5">
                  <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    <CountUp value={stat.value} decimals={stat.decimals} />
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                    {stat.label}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealList>
        </div>
      </div>
    </section>
  );
}
