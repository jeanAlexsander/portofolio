"use client";

import { useI18n } from "@/lib/i18n/provider";

export function SkipLink() {
  const { t } = useI18n();

  return (
    <a
      href="#main"
      className="no-print sr-only z-[100] rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      {t.nav.skipToContent}
    </a>
  );
}
