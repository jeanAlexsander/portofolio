"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";

export function NotFoundView() {
  const { t } = useI18n();

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-50 dark:opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[100px]"
      />

      <div className="container-page text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
          {t.notFound.code}
        </p>
        <h1 className="mx-auto mt-4 max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          {t.notFound.description}
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.notFound.cta}
        </Link>
      </div>
    </section>
  );
}
