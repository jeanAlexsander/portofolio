"use client";

import Link from "next/link";
import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ImagePlus,
  Loader2,
  Plus,
  Save,
  X,
} from "lucide-react";
import { ProjectCard } from "@/components/site/project-card";
import { ProjectCover } from "@/components/site/project-cover";
import { saveProjectAction } from "@/lib/actions/projects";
import type { ActionResult, Project } from "@/lib/types";
import { slugify } from "@/lib/utils";

const initialState: ActionResult = { status: "idle" };
const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

function validateFile(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return "Format gambar harus JPG, PNG, atau WebP.";
  }
  if (file.size > MAX_IMAGE_SIZE) {
    return "Ukuran gambar maksimal 2 MB.";
  }
  return null;
}

export function ProjectForm({
  mode,
  project,
}: {
  mode: "create" | "edit";
  project?: Project;
}) {
  const [state, formAction, pending] = useActionState(
    saveProjectAction,
    initialState,
  );

  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(mode === "edit");
  const [summary, setSummary] = useState(project?.summary ?? "");
  const [role, setRole] = useState(project?.role ?? "");
  const [period, setPeriod] = useState(project?.period ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [demoUrl, setDemoUrl] = useState(project?.demo_url ?? "");
  const [repoUrl, setRepoUrl] = useState(project?.repo_url ?? "");
  const [isPublished, setIsPublished] = useState(project?.is_published ?? true);

  const [techStack, setTechStack] = useState<string[]>(
    project?.tech_stack ?? [],
  );
  const [techInput, setTechInput] = useState("");

  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(
    project?.cover_image ?? null,
  );
  const [removeCover, setRemoveCover] = useState(false);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const [existingGallery, setExistingGallery] = useState<string[]>(
    project?.gallery ?? [],
  );
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!slugEdited) {
      setSlug(slugify(title));
    }
  }, [title, slugEdited]);

  const addTech = () => {
    const value = techInput.trim();
    if (!value) return;
    if (techStack.length >= 12) {
      setLocalError("Maksimal 12 teknologi per project.");
      return;
    }
    if (techStack.some((tech) => tech.toLowerCase() === value.toLowerCase())) {
      setTechInput("");
      return;
    }
    setTechStack((current) => [...current, value]);
    setTechInput("");
    setLocalError(null);
  };

  const syncGalleryInput = (files: File[]) => {
    const input = galleryInputRef.current;
    if (!input) return;
    const transfer = new DataTransfer();
    files.forEach((file) => transfer.items.add(file));
    input.files = transfer.files;
  };

  const handleGalleryChange = (files: FileList | null) => {
    if (!files) return;
    const selected = Array.from(files);
    if (selected.length > 6) {
      setLocalError("Maksimal 6 gambar galeri.");
      return;
    }
    for (const file of selected) {
      const message = validateFile(file);
      if (message) {
        setLocalError(message);
        return;
      }
    }
    setLocalError(null);
    setGalleryFiles(selected);
    setGalleryPreviews(selected.map((file) => URL.createObjectURL(file)));
  };

  const removeGalleryFile = (index: number) => {
    const next = galleryFiles.filter((_, itemIndex) => itemIndex !== index);
    setGalleryFiles(next);
    setGalleryPreviews((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
    syncGalleryInput(next);
  };

  const previewProject = useMemo<Project>(
    () => ({
      id: project?.id ?? "preview",
      slug: slug || "preview",
      title: title || "Judul project",
      title_en: null,
      summary:
        summary ||
        "Deskripsi singkat project akan tampil di sini. Jelaskan masalah yang diselesaikan dan hasilnya.",
      summary_en: null,
      description: description || "",
      description_en: null,
      role: role || null,
      role_en: null,
      tech_stack: techStack,
      demo_url: demoUrl || null,
      repo_url: repoUrl || null,
      cover_image: coverPreview,
      gallery: [],
      period: period || null,
      is_published: isPublished,
      sort_order: 0,
      created_at: new Date().toISOString(),
    }),
    [
      coverPreview,
      demoUrl,
      description,
      isPublished,
      period,
      project?.id,
      repoUrl,
      role,
      slug,
      summary,
      techStack,
      title,
    ],
  );

  const errorFor = (field: string) => state.fieldErrors?.[field]?.[0];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Kembali ke daftar project
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            {mode === "create" ? "Tambah project" : "Edit project"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Judul, slug, deskripsi singkat, dan minimal satu teknologi wajib
            diisi.
          </p>
        </div>
      </div>

      {state.status === "error" && state.message && (
        <p
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {state.message}
        </p>
      )}

      {localError && (
        <p
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-sm text-amber-700 dark:text-amber-300"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {localError}
        </p>
      )}

      <form
        id="project-form"
        action={formAction}
        className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start"
      >
        {project && <input type="hidden" name="id" value={project.id} />}
        <input
          type="hidden"
          name="tech_stack"
          value={JSON.stringify(techStack)}
        />
        <input
          type="hidden"
          name="existing_gallery"
          value={JSON.stringify(existingGallery)}
        />
        <input
          type="hidden"
          name="remove_cover"
          value={removeCover ? "true" : "false"}
        />

        <div className="space-y-5">
          <section className="card space-y-4 p-5 md:p-6">
            <h2 className="text-sm font-semibold">Informasi dasar</h2>

            <div>
              <label htmlFor="title" className="label">
                Judul project <span className="text-accent">*</span>
              </label>
              <input
                id="title"
                name="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="input"
                placeholder="Contoh: Dashboard Rekap Persembahan"
                required
                aria-invalid={Boolean(errorFor("title"))}
              />
              {errorFor("title") && (
                <p className="mt-1.5 text-xs text-red-500">{errorFor("title")}</p>
              )}
            </div>

            <div>
              <label htmlFor="slug" className="label">
                Slug <span className="text-accent">*</span>
              </label>
              <div className="flex items-center rounded-xl border border-border bg-surface focus-within:border-accent">
                <span className="pl-3 font-mono text-[11px] text-muted">
                  /projects/
                </span>
                <input
                  id="slug"
                  name="slug"
                  value={slug}
                  onChange={(event) => {
                    setSlug(event.target.value);
                    setSlugEdited(true);
                  }}
                  className="w-full rounded-xl bg-transparent px-1 py-2.5 pr-3 font-mono text-xs outline-none"
                  placeholder="nama-project"
                  required
                  aria-invalid={Boolean(errorFor("slug"))}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-muted">
                Otomatis dari judul. Hanya huruf kecil, angka, dan tanda hubung.
              </p>
              {errorFor("slug") && (
                <p className="mt-1.5 text-xs text-red-500">{errorFor("slug")}</p>
              )}
            </div>

            <div>
              <label htmlFor="summary" className="label">
                Deskripsi singkat <span className="text-accent">*</span>
              </label>
              <textarea
                id="summary"
                name="summary"
                value={summary}
                onChange={(event) => setSummary(event.target.value)}
                rows={3}
                maxLength={400}
                className="input resize-y"
                placeholder="Satu atau dua kalimat untuk kartu project."
                required
                aria-invalid={Boolean(errorFor("summary"))}
              />
              <div className="mt-1 flex items-center justify-between">
                {errorFor("summary") ? (
                  <p className="text-xs text-red-500">{errorFor("summary")}</p>
                ) : (
                  <span className="text-[11px] text-muted">
                    Tampil di kartu dan hasil pencarian.
                  </span>
                )}
                <span className="font-mono text-[10px] text-muted">
                  {summary.length}/400
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="role" className="label">
                  Peran
                </label>
                <input
                  id="role"
                  name="role"
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  className="input"
                  placeholder="Full-Stack Developer"
                />
              </div>
              <div>
                <label htmlFor="period" className="label">
                  Periode
                </label>
                <input
                  id="period"
                  name="period"
                  value={period}
                  onChange={(event) => setPeriod(event.target.value)}
                  className="input"
                  placeholder="Agustus – September 2026"
                />
              </div>
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-border bg-surface-2/60 p-3">
              <input
                type="checkbox"
                name="is_published"
                value="true"
                checked={isPublished}
                onChange={(event) => setIsPublished(event.target.checked)}
                className="mt-0.5 size-4 accent-[var(--accent)]"
              />
              <span>
                <span className="block text-sm font-medium">Terbitkan</span>
                <span className="block text-[11px] text-muted">
                  Project langsung tampil di halaman publik setelah disimpan.
                </span>
              </span>
            </label>
          </section>

          <section className="card space-y-4 p-5 md:p-6">
            <h2 className="text-sm font-semibold">Deskripsi lengkap</h2>
            <div>
              <label htmlFor="description" className="label">
                Ceritakan project
              </label>
              <textarea
                id="description"
                name="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={8}
                className="input resize-y"
                placeholder="Latar belakang, fitur utama, tantangan, dan hasil. Pisahkan paragraf dengan baris kosong."
              />
              <p className="mt-1.5 text-[11px] text-muted">
                Pisahkan paragraf dengan satu baris kosong.
              </p>
            </div>
          </section>

          <section className="card space-y-4 p-5 md:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold">
                Teknologi <span className="text-accent">*</span>
              </h2>
              <span className="font-mono text-[10px] text-muted">
                {techStack.length}/12
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {techStack.length === 0 && (
                <p className="text-xs text-muted">Belum ada teknologi.</p>
              )}
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2 py-1 pl-2.5 pr-1 text-xs"
                >
                  {tech}
                  <button
                    type="button"
                    onClick={() =>
                      setTechStack((current) =>
                        current.filter((item) => item !== tech),
                      )
                    }
                    aria-label={`Hapus ${tech}`}
                    className="inline-flex size-5 items-center justify-center rounded-full text-muted hover:bg-red-500/10 hover:text-red-500"
                  >
                    <X className="size-3" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                value={techInput}
                onChange={(event) => setTechInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === ",") {
                    event.preventDefault();
                    addTech();
                  }
                }}
                className="input"
                placeholder="Next.js, TypeScript, Supabase..."
              />
              <button
                type="button"
                onClick={addTech}
                className="btn btn-ghost shrink-0"
              >
                <Plus className="size-4" aria-hidden="true" />
                Tambah
              </button>
            </div>
            {errorFor("tech_stack") && (
              <p className="text-xs text-red-500">{errorFor("tech_stack")}</p>
            )}
          </section>

          <section className="card space-y-4 p-5 md:p-6">
            <h2 className="text-sm font-semibold">Tautan</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="demo_url" className="label">
                  Tautan demo
                </label>
                <input
                  id="demo_url"
                  name="demo_url"
                  type="url"
                  value={demoUrl}
                  onChange={(event) => setDemoUrl(event.target.value)}
                  className="input"
                  placeholder="https://..."
                />
                {errorFor("demo_url") && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errorFor("demo_url")}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="repo_url" className="label">
                  Tautan repositori
                </label>
                <input
                  id="repo_url"
                  name="repo_url"
                  type="url"
                  value={repoUrl}
                  onChange={(event) => setRepoUrl(event.target.value)}
                  className="input"
                  placeholder="https://github.com/..."
                />
                {errorFor("repo_url") && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errorFor("repo_url")}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="card space-y-5 p-5 md:p-6">
            <h2 className="text-sm font-semibold">Gambar</h2>

            <div>
              <label htmlFor="cover" className="label">
                Gambar sampul
              </label>
              <input
                ref={coverInputRef}
                id="cover"
                name="cover"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  const message = validateFile(file);
                  if (message) {
                    setLocalError(message);
                    event.target.value = "";
                    return;
                  }
                  setLocalError(null);
                  setCoverFile(file);
                  setCoverPreview(URL.createObjectURL(file));
                  setRemoveCover(false);
                }}
                className="block w-full text-xs text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-accent-soft file:px-3 file:py-2 file:text-xs file:font-medium file:text-accent"
              />
              <p className="mt-1.5 text-[11px] text-muted">
                JPG, PNG, atau WebP. Maksimal 2 MB. Rasio ideal 16:10.
              </p>
              {errorFor("cover") && (
                <p className="mt-1.5 text-xs text-red-500">{errorFor("cover")}</p>
              )}

              {coverPreview && !removeCover ? (
                <div className="mt-3 flex items-start gap-3">
                  <div className="relative h-24 w-40 overflow-hidden rounded-lg border border-border">
                    {coverFile ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={coverPreview}
                        alt="Pratinjau sampul"
                        className="size-full object-cover"
                      />
                    ) : (
                      <ProjectCover
                        project={previewProject}
                        sizes="160px"
                        className="size-full"
                      />
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCoverFile(null);
                      setCoverPreview(null);
                      setRemoveCover(true);
                      if (coverInputRef.current) coverInputRef.current.value = "";
                    }}
                    className="inline-flex items-center gap-1 text-xs text-muted hover:text-red-500"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    Hapus sampul
                  </button>
                </div>
              ) : (
                <p className="mt-3 text-[11px] text-muted">
                  Tanpa gambar, kartu memakai ilustrasi gradien otomatis.
                </p>
              )}
            </div>

            <div className="border-t border-border pt-5">
              <label htmlFor="gallery" className="label">
                Galeri
              </label>
              <input
                ref={galleryInputRef}
                id="gallery"
                name="gallery"
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => handleGalleryChange(event.target.files)}
                className="block w-full text-xs text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-accent-soft file:px-3 file:py-2 file:text-xs file:font-medium file:text-accent"
              />
              <p className="mt-1.5 text-[11px] text-muted">
                Maksimal 6 gambar, masing-masing 2 MB.
              </p>
              {errorFor("gallery") && (
                <p className="mt-1.5 text-xs text-red-500">
                  {errorFor("gallery")}
                </p>
              )}

              {(existingGallery.length > 0 || galleryPreviews.length > 0) && (
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {existingGallery.map((url) => (
                    <div
                      key={url}
                      className="group relative aspect-square overflow-hidden rounded-lg border border-border"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={url}
                        alt="Gambar galeri"
                        className="size-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setExistingGallery((current) =>
                            current.filter((item) => item !== url),
                          )
                        }
                        aria-label="Hapus gambar galeri"
                        className="absolute right-1 top-1 inline-flex size-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-red-600"
                      >
                        <X className="size-3" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                  {galleryPreviews.map((preview, index) => (
                    <div
                      key={preview}
                      className="group relative aspect-square overflow-hidden rounded-lg border border-border"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={preview}
                        alt={`Pratinjau galeri ${index + 1}`}
                        className="size-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeGalleryFile(index)}
                        aria-label="Hapus gambar galeri"
                        className="absolute right-1 top-1 inline-flex size-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-red-600"
                      >
                        <X className="size-3" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="card space-y-4 p-5 md:p-6">
            <div>
              <h2 className="text-sm font-semibold">Versi Bahasa Inggris</h2>
              <p className="mt-1 text-[11px] text-muted">
                Opsional. Jika kosong, versi Indonesia dipakai saat pengunjung
                memilih English.
              </p>
            </div>

            <div>
              <label htmlFor="title_en" className="label">
                Judul (EN)
              </label>
              <input
                id="title_en"
                name="title_en"
                defaultValue={project?.title_en ?? ""}
                className="input"
                placeholder="Project title in English"
              />
            </div>

            <div>
              <label htmlFor="role_en" className="label">
                Peran (EN)
              </label>
              <input
                id="role_en"
                name="role_en"
                defaultValue={project?.role_en ?? ""}
                className="input"
                placeholder="Full-Stack Developer"
              />
            </div>

            <div>
              <label htmlFor="summary_en" className="label">
                Deskripsi singkat (EN)
              </label>
              <textarea
                id="summary_en"
                name="summary_en"
                defaultValue={project?.summary_en ?? ""}
                rows={3}
                maxLength={400}
                className="input resize-y"
                placeholder="Short summary for the project card."
              />
            </div>

            <div>
              <label htmlFor="description_en" className="label">
                Deskripsi lengkap (EN)
              </label>
              <textarea
                id="description_en"
                name="description_en"
                defaultValue={project?.description_en ?? ""}
                rows={6}
                className="input resize-y"
                placeholder="Full project description in English."
              />
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-6">
          <div className="card p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Pratinjau kartu
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-current" />
                {isPublished ? "Terbit" : "Draf"}
              </span>
            </div>
            <div className="pointer-events-none select-none">
              <ProjectCard project={previewProject} />
            </div>
          </div>

          <div className="card space-y-3 p-4">
            <button
              type="submit"
              form="project-form"
              disabled={pending}
              className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
            >
              {pending ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="size-4" aria-hidden="true" />
              )}
              {pending ? "Menyimpan..." : "Simpan project"}
            </button>
            <Link href="/admin" className="btn btn-ghost w-full">
              Batal
            </Link>
            <p className="flex items-start gap-1.5 text-[10px] leading-relaxed text-muted">
              <ImagePlus className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
              Gambar diunggah ke Supabase Storage dan dihapus otomatis saat
              project dihapus.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
