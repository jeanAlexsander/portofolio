"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Mail,
} from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
} from "@/components/icons/brand-icons";
import { TypewriterText } from "@/components/site/typewriter-text";
import { useI18n } from "@/lib/i18n/provider";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/site-config";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function Hero() {
  const { t, locale } = useI18n();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-10 md:pb-24 md:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-60 dark:opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
      />

      <div className="container-page grid items-center gap-8 sm:gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.h1
            variants={item}
            className="mt-2 text-[clamp(1.75rem,8.5vw,2.25rem)] font-semibold leading-[1.08] tracking-tight sm:text-5xl sm:leading-[1.05] lg:text-5xl"
          >
            <TypewriterText
              key={locale}
              phrases={t.hero.rotating}
              srOnlyText={`${profile.name} — ${t.hero.role}`}
              emphasisClassName="text-accent"
              className="block min-h-[2.2em] sm:min-h-[1.1em] sm:min-w-[22ch] sm:whitespace-nowrap"
            />
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap gap-3 sm:mt-8"
          >
            <Link
              href="#projects"
              className="btn btn-primary group max-[359px]:w-full"
            >
              {t.hero.viewProjects}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={siteConfig.cvPath}
              className="btn btn-ghost max-[359px]:w-full"
            >
              <Download className="size-4" aria-hidden="true" />
              {t.hero.downloadCv}
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted sm:mt-8"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
              {t.footer.elsewhere}
            </span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            <div className="flex items-center gap-1">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <GithubIcon className="size-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <LinkedinIcon className="size-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={t.contact.email}
                className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <Mail className="size-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: reduceMotion ? 0 : parallaxY }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none"
        >
          <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-[var(--shadow-lift)] sm:aspect-auto">
            <Image
              src="/images/jean1.jpg"
              alt={profile.name}
              width={2242}
              height={3986}
              sizes="(max-width: 768px) 100vw, 40vw"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-105 sm:h-auto"
              priority
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {t.hero.based}
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              2025
            </span>
          </div>
        </motion.div>
      </div>

      <div className="container-page mt-14 hidden md:block">
        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
        >
          <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
          {t.hero.scroll}
        </a>
      </div>
    </section>
  );
}
