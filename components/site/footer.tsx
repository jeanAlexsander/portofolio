"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
} from "@/components/icons/brand-icons";
import { useI18n } from "@/lib/i18n/provider";
import { siteConfig } from "@/lib/site-config";

const sections = [
  { id: "about", key: "about" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "skills", key: "skills" },
  { id: "education", key: "education" },
  { id: "contact", key: "contact" },
] as const;

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-border bg-surface/50">
      <div className="container-page py-10 sm:py-12 md:py-14">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-block text-sm font-semibold tracking-tight transition-colors hover:text-accent"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {t.footer.tagline}. {t.hero.role}.
            </p>
            <div className="mt-4 flex items-center gap-1 text-muted">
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
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {t.footer.navigation}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:block sm:space-y-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <Link
                    href={`/#${section.id}`}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {t.nav[section.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {t.footer.elsewhere}
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {t.contact.email}
                </a>
              </li>
              <li>
                <Link
                  href={siteConfig.cvPath}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {t.hero.downloadCv}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {t.nav.admin}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>{t.footer.builtWith}</p>
            <a
              href="#home"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              <ArrowUp className="size-3.5" aria-hidden="true" />
              {t.footer.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
