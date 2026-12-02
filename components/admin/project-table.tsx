"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Pencil,
  Trash2,
} from "lucide-react";
import { ProjectCover } from "@/components/site/project-cover";
import { deleteProjectAction } from "@/lib/actions/projects";
import type { Project } from "@/lib/types";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function ProjectTable({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const [target, setTarget] = useState<Project | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const confirmDelete = () => {
    if (!target) return;
    setError(null);

    startTransition(async () => {
      const result = await deleteProjectAction(target.id);
      if (result.status === "error") {
        setError(result.message ?? "Gagal menghapus project.");
        return;
      }
      setTarget(null);
      router.refresh();
    });
  };

  if (projects.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center p-10 text-center">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-base font-semibold">Belum ada project</h2>
        <p className="mt-1 max-w-sm text-sm text-muted">
          Tambahkan project pertama. Setelah disimpan, project langsung tampil di
          halaman publik.
        </p>
        <Link href="/admin/projects/new" className="btn btn-primary mt-5">
          Tambah project
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="card overflow-hidden">
        <div className="hidden grid-cols-[76px_1fr_140px_110px_140px] gap-4 border-b border-border bg-surface-2/60 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted md:grid">
          <span>Gambar</span>
          <span>Project</span>
          <span>Periode</span>
          <span>Status</span>
          <span className="text-right">Aksi</span>
        </div>

        <ul className="divide-y divide-border">
          {projects.map((project) => (
            <li
              key={project.id}
              className="grid gap-3 px-4 py-4 md:grid-cols-[76px_1fr_140px_110px_140px] md:items-center md:gap-4"
            >
              <ProjectCover
                project={project}
                sizes="76px"
                className="h-14 w-[76px] shrink-0 rounded-lg border border-border"
              />

              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{project.title}</p>
                <p className="truncate font-mono text-[10px] text-muted">
                  /projects/{project.slug}
                </p>
                <p className="mt-1 text-[10px] text-muted md:hidden">
                  {project.period ?? "—"} ·{" "}
                  {project.is_published ? "Terbit" : "Draf"}
                </p>
              </div>

              <div className="hidden md:block">
                <p className="text-xs text-muted">{project.period ?? "—"}</p>
                <p className="mt-0.5 font-mono text-[10px] text-muted">
                  {formatDate(project.created_at)}
                </p>
              </div>

              <div className="hidden md:block">
                <span
                  className={
                    project.is_published
                      ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400"
                      : "inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2 py-1 text-[10px] font-medium text-amber-600 dark:text-amber-400"
                  }
                >
                  <span className="size-1.5 rounded-full bg-current" />
                  {project.is_published ? "Terbit" : "Draf"}
                </span>
              </div>

              <div className="flex items-center gap-1 md:justify-end">
                <Link
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  aria-label={`Lihat ${project.title}`}
                  className="inline-flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/admin/projects/${project.id}/edit`}
                  aria-label={`Edit ${project.title}`}
                  className="inline-flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  <Pencil className="size-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setTarget(project);
                  }}
                  aria-label={`Hapus ${project.title}`}
                  className="inline-flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-red-500/10 hover:text-red-500"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {target && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            onClick={() => {
              if (!pending) setTarget(null);
            }}
          >
            <motion.div
              className="card w-full max-w-md p-6"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(event) => event.stopPropagation()}
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
                <Trash2 className="size-5" aria-hidden="true" />
              </span>
              <h2
                id="delete-title"
                className="mt-4 text-base font-semibold tracking-tight"
              >
                Hapus project?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <span className="font-medium text-foreground">
                  {target.title}
                </span>{" "}
                akan dihapus beserta gambar sampul dan galerinya. Tindakan ini
                tidak bisa dibatalkan.
              </p>

              {error && (
                <p className="mt-3 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-300">
                  <AlertCircle
                    className="mt-0.5 size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  {error}
                </p>
              )}

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setTarget(null)}
                  disabled={pending}
                  className="btn btn-ghost"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  disabled={pending}
                  className="btn bg-red-600 text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {pending ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Trash2 className="size-4" aria-hidden="true" />
                  )}
                  {pending ? "Menghapus..." : "Ya, hapus"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
