"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { LanguageToggle } from "@/components/site/language-toggle";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { useI18n } from "@/lib/i18n/provider";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const sections = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "skills", key: "skills" },
  { id: "education", key: "education" },
  { id: "contact", key: "contact" },
] as const;

export function Navbar() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.5] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "no-print fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-border bg-background/85 shadow-[0_8px_30px_-24px_rgba(0,0,0,0.4)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page">
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-300",
              scrolled ? "h-14" : "h-16 md:h-[72px]",
            )}
          >
            <nav aria-label="Navigasi utama" className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
              {sections.map((section) => (
                <Link
                  key={section.id}
                  href={`/#${section.id}`}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                    pathname === "/" && active === section.id
                      ? "text-foreground"
                      : "text-muted hover:text-foreground",
                  )}
                >
                  {t.nav[section.key]}
                  {pathname === "/" && active === section.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <div className="md:hidden">
                <ThemeToggle compact />
              </div>

              <div className="hidden items-center gap-2 md:flex">
                <LanguageToggle />
                <ThemeToggle />
                <Link
                  href={siteConfig.cvPath}
                  className="btn btn-primary ml-1 !px-3.5 !py-2 text-xs"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  CV
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label={t.nav.menu}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface/70 text-foreground lg:hidden"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto overscroll-contain bg-background lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container-page flex h-16 shrink-0 items-center justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.nav.close}
                className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Navigasi seluler"
              className="container-page flex flex-1 flex-col justify-start gap-0.5 py-4 sm:justify-center sm:py-0"
            >
              {sections.map((section, index) => (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * index, duration: 0.25 }}
                >
                  <Link
                    href={`/#${section.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 border-b border-border py-3 text-xl font-semibold tracking-tight text-foreground sm:py-3.5 sm:text-2xl"
                  >
                    <span className="font-mono text-[10px] text-accent">
                      0{index + 1}
                    </span>
                    {t.nav[section.key]}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="container-page flex shrink-0 flex-wrap items-center justify-between gap-3 pb-8 pt-4">
              <div className="flex items-center gap-2">
                <LanguageToggle compact />
                <ThemeToggle compact />
              </div>
              <Link
                href={siteConfig.cvPath}
                onClick={() => setOpen(false)}
                className="btn btn-primary max-[359px]:w-full"
              >
                <Download className="size-4" aria-hidden="true" />
                {t.hero.downloadCv}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
