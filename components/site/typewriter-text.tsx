"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";

type TypewriterTextProps = {
  phrases: string[];
  className?: string;
  /** Kelas tambahan untuk frasa selain frasa pertama. */
  emphasisClassName?: string;
  /** Teks lengkap untuk pembaca layar dan mesin pencari. */
  srOnlyText?: string;
  typingMs?: number;
  deletingMs?: number;
  holdMs?: number;
};

/**
 * Efek ketik/hapus yang bergantian antar frasa.
 *
 * Render pertama selalu frasa utuh supaya HTML dari server sudah berisi
 * teks lengkap (baik untuk SEO). Saat `prefers-reduced-motion` aktif,
 * teks ditampilkan statis tanpa animasi.
 */
export function TypewriterText({
  phrases,
  className,
  emphasisClassName,
  srOnlyText,
  typingMs = 65,
  deletingMs = 32,
  holdMs = 1600,
}: TypewriterTextProps) {
  const reduceMotion = useReducedMotion();
  const list = useMemo(() => phrases.filter(Boolean), [phrases]);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [length, setLength] = useState(list[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion || list.length < 2) {
      setPhraseIndex(0);
      setLength(list[0]?.length ?? 0);
      setDeleting(false);
      return;
    }

    const current = list[phraseIndex] ?? "";
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && length < current.length) {
      timer = setTimeout(() => setLength((value) => value + 1), typingMs);
    } else if (!deleting && length === current.length) {
      timer = setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && length > 0) {
      timer = setTimeout(() => setLength((value) => value - 1), deletingMs);
    } else {
      timer = setTimeout(() => {
        setPhraseIndex((index) => (index + 1) % list.length);
        setDeleting(false);
        setLength(0);
      }, 280);
    }

    return () => clearTimeout(timer);
  }, [
    deleting,
    deletingMs,
    holdMs,
    length,
    list,
    phraseIndex,
    reduceMotion,
    typingMs,
  ]);

  const current = list[phraseIndex] ?? "";
  const visible = current.slice(0, Math.min(length, current.length));
  const isEmphasis = phraseIndex > 0;

  return (
    <span className={className}>
      {srOnlyText ? <span className="sr-only">{srOnlyText}</span> : null}
      <span aria-hidden="true">
        <span className={isEmphasis ? emphasisClassName : undefined}>
          {visible}
        </span>
        {!reduceMotion ? <span className="typewriter-caret" /> : null}
      </span>
    </span>
  );
}
