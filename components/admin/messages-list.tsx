"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  AlertCircle,
  Check,
  Inbox,
  Loader2,
  Mail,
  MailOpen,
  Reply,
  Trash2,
} from "lucide-react";
import {
  deleteMessageAction,
  setMessageReadAction,
} from "@/lib/actions/messages";
import type { ActionResult, ContactMessage } from "@/lib/types";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function MessagesList({ messages }: { messages: ContactMessage[] }) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const run = (
    id: string,
    action: () => Promise<ActionResult>,
    after?: () => void,
  ) => {
    setPendingId(id);
    setError(null);
    startTransition(async () => {
      const result = await action();
      if (result.status === "error") {
        setError(result.message ?? "Terjadi kesalahan.");
      } else {
        after?.();
        router.refresh();
      }
      setPendingId(null);
    });
  };

  if (messages.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center p-10 text-center">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <Inbox className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-base font-semibold">Belum ada pesan</h2>
        <p className="mt-1 max-w-sm text-sm text-muted">
          Pesan dari formulir kontak di halaman publik akan muncul di sini.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      {messages.map((message) => {
        const busy = pendingId === message.id;
        const confirming = confirmId === message.id;

        return (
          <article
            key={message.id}
            className={
              message.is_read
                ? "card p-4 md:p-5"
                : "card border-accent/40 bg-accent-soft/30 p-4 md:p-5"
            }
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {!message.is_read && (
                    <span className="size-2 rounded-full bg-accent" aria-label="Belum dibaca" />
                  )}
                  <h2 className="text-sm font-semibold">{message.name}</h2>
                  <span className="font-mono text-[10px] text-muted">
                    {formatDate(message.created_at)}
                  </span>
                </div>
                <a
                  href={`mailto:${message.email}`}
                  className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-accent hover:underline"
                >
                  <Mail className="size-3" aria-hidden="true" />
                  {message.email}
                </a>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    run(message.id, () =>
                      setMessageReadAction(message.id, !message.is_read),
                    )
                  }
                  disabled={busy}
                  aria-label={
                    message.is_read ? "Tandai belum dibaca" : "Tandai dibaca"
                  }
                  title={message.is_read ? "Tandai belum dibaca" : "Tandai dibaca"}
                  className="inline-flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-foreground disabled:opacity-50"
                >
                  {busy ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : message.is_read ? (
                    <Mail className="size-4" aria-hidden="true" />
                  ) : (
                    <MailOpen className="size-4" aria-hidden="true" />
                  )}
                </button>
                <a
                  href={`mailto:${message.email}?subject=${encodeURIComponent(
                    "Balasan dari portofolio Jean",
                  )}`}
                  aria-label={`Balas ${message.name}`}
                  className="inline-flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  <Reply className="size-4" aria-hidden="true" />
                </a>
                {confirming ? (
                  <span className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        run(
                          message.id,
                          () => deleteMessageAction(message.id),
                          () => setConfirmId(null),
                        )
                      }
                      disabled={busy}
                      className="inline-flex h-8 items-center gap-1 rounded-lg bg-red-600 px-2 text-[11px] font-medium text-white disabled:opacity-60"
                    >
                      {busy ? (
                        <Loader2
                          className="size-3 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Check className="size-3" aria-hidden="true" />
                      )}
                      Hapus
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmId(null)}
                      className="inline-flex h-8 items-center rounded-lg border border-border px-2 text-[11px]"
                    >
                      Batal
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmId(message.id)}
                    aria-label={`Hapus pesan dari ${message.name}`}
                    className="inline-flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-red-500/10 hover:text-red-500"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted">
              {message.message}
            </p>
          </article>
        );
      })}
    </div>
  );
}
