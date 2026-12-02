"use client";

import { Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { locale, toggleLocale, t } = useI18n();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.lang.switchTo}
      title={t.lang.switchTo}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-surface/70 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-surface-2",
        compact ? "h-11 px-3" : "h-9 px-2.5",
      )}
    >
      <Globe className="size-3.5" aria-hidden="true" />
      {locale === "id" ? "EN" : "ID"}
    </button>
  );
}
