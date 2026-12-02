"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireAdmin } from "@/lib/supabase/auth";
import {
  deleteProjectImages,
  uploadProjectImage,
  validateImageFile,
} from "@/lib/supabase/storage";
import type { ActionResult } from "@/lib/types";
import { slugify } from "@/lib/utils";
import { fieldErrorsFrom, projectSchema } from "@/lib/validations";

const MAX_GALLERY_IMAGES = 6;

function readFile(formData: FormData, key: string): File | null {
  const value = formData.get(key);
  if (value instanceof File && value.size > 0) return value;
  return null;
}

function readStringArray(value: FormDataEntryValue | null): string[] {
  if (typeof value !== "string" || value.trim() === "") return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function readProjectForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();

  return {
    title,
    slug: slugInput || slugify(title),
    title_en: String(formData.get("title_en") ?? ""),
    summary: String(formData.get("summary") ?? ""),
    summary_en: String(formData.get("summary_en") ?? ""),
    description: String(formData.get("description") ?? ""),
    description_en: String(formData.get("description_en") ?? ""),
    role: String(formData.get("role") ?? ""),
    role_en: String(formData.get("role_en") ?? ""),
    tech_stack: readStringArray(formData.get("tech_stack")).map((tech) =>
      tech.trim(),
    ),
    demo_url: String(formData.get("demo_url") ?? ""),
    repo_url: String(formData.get("repo_url") ?? ""),
    period: String(formData.get("period") ?? ""),
    is_published: formData.get("is_published") === "true",
  };
}

async function ensureUniqueSlug(
  supabase: SupabaseClient,
  base: string,
  excludeId?: string,
) {
  let candidate = base || "project";

  for (let attempt = 1; attempt <= 40; attempt += 1) {
    const { data, error } = await supabase
      .from("projects")
      .select("id")
      .eq("slug", candidate)
      .maybeSingle();

    if (error) throw new Error(error.message);
    if (!data || data.id === excludeId) return candidate;

    candidate = `${base}-${attempt + 1}`;
  }

  return `${base}-${Date.now()}`;
}

type ExistingProject = {
  id: string;
  slug: string;
  cover_image: string | null;
  gallery: string[];
};

async function getExistingProject(
  supabase: SupabaseClient,
  id: string,
): Promise<ExistingProject | null> {
  const { data, error } = await supabase
    .from("projects")
    .select("id, slug, cover_image, gallery")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;

  return {
    id: String(data.id),
    slug: String(data.slug),
    cover_image: (data.cover_image as string | null) ?? null,
    gallery: Array.isArray(data.gallery) ? (data.gallery as string[]) : [],
  };
}

export async function saveProjectAction(
  _previous: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  let redirectTo = "/admin";

  try {
    const { supabase, user } = await requireAdmin();
    const id = String(formData.get("id") ?? "").trim();
    const raw = readProjectForm(formData);
    const parsed = projectSchema.safeParse(raw);

    if (!parsed.success) {
      return {
        status: "error",
        message: "Periksa kembali isian formulir.",
        fieldErrors: fieldErrorsFrom(parsed.error),
      };
    }

    const data = parsed.data;
    const coverFile = readFile(formData, "cover");
    const galleryFiles = formData
      .getAll("gallery")
      .filter(
        (value): value is File => value instanceof File && value.size > 0,
      )
      .slice(0, MAX_GALLERY_IMAGES);

    const filesToValidate = [
      ...(coverFile ? [{ file: coverFile, field: "cover" }] : []),
      ...galleryFiles.map((file) => ({ file, field: "gallery" })),
    ];

    for (const entry of filesToValidate) {
      const message = validateImageFile(entry.file);
      if (message) {
        return {
          status: "error",
          message,
          fieldErrors: { [entry.field]: [message] },
        };
      }
    }

    const existing = id ? await getExistingProject(supabase, id) : null;

    if (id && !existing) {
      return { status: "error", message: "Project tidak ditemukan." };
    }

    const slug = await ensureUniqueSlug(
      supabase,
      slugify(data.slug),
      id || undefined,
    );

    const retainedGallery = existing
      ? readStringArray(formData.get("existing_gallery")).filter((url) =>
          existing.gallery.includes(url),
        )
      : [];

    const uploadedUrls: string[] = [];
    let coverUrl = existing?.cover_image ?? null;

    if (coverFile) {
      coverUrl = await uploadProjectImage(supabase, coverFile, user.id, slug);
      uploadedUrls.push(coverUrl);
    }

    if (formData.get("remove_cover") === "true") {
      coverUrl = null;
    }

    const gallery = [...retainedGallery];

    for (const file of galleryFiles) {
      const url = await uploadProjectImage(supabase, file, user.id, slug);
      uploadedUrls.push(url);
      gallery.push(url);
    }

    const payload = {
      slug,
      title: data.title,
      title_en: data.title_en || null,
      summary: data.summary,
      summary_en: data.summary_en || null,
      description: data.description || null,
      description_en: data.description_en || null,
      role: data.role || null,
      role_en: data.role_en || null,
      tech_stack: data.tech_stack,
      demo_url: data.demo_url || null,
      repo_url: data.repo_url || null,
      period: data.period || null,
      is_published: data.is_published,
      cover_image: coverUrl,
      gallery,
      ...(id ? {} : { sort_order: 0 }),
    };

    const { error } = id
      ? await supabase.from("projects").update(payload).eq("id", id)
      : await supabase.from("projects").insert(payload);

    if (error) {
      await deleteProjectImages(supabase, uploadedUrls);
      console.error("Gagal menyimpan project:", error.message);
      return {
        status: "error",
        message:
          error.code === "23505"
            ? "Slug sudah dipakai project lain. Coba slug yang berbeda."
            : `Gagal menyimpan project: ${error.message}`,
      };
    }

    if (existing) {
      const removedImages = [existing.cover_image, ...existing.gallery].filter(
        (url): url is string =>
          Boolean(url) && url !== coverUrl && !gallery.includes(url as string),
      );
      await deleteProjectImages(supabase, removedImages);
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath(`/projects/${slug}`);
    revalidatePath("/sitemap.xml");

    redirectTo = id ? "/admin?status=updated" : "/admin?status=created";
  } catch (error) {
    console.error("Gagal menyimpan project:", error);
    return {
      status: "error",
      message:
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat menyimpan project.",
    };
  }

  redirect(redirectTo);
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const existing = await getExistingProject(supabase, id);

    if (!existing) {
      return { status: "error", message: "Project tidak ditemukan." };
    }

    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) {
      console.error("Gagal menghapus project:", error.message);
      return { status: "error", message: `Gagal menghapus project: ${error.message}` };
    }

    await deleteProjectImages(supabase, [
      existing.cover_image,
      ...existing.gallery,
    ]);

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath(`/projects/${existing.slug}`);
    revalidatePath("/sitemap.xml");

    return { status: "success", message: "Project dihapus." };
  } catch (error) {
    console.error("Gagal menghapus project:", error);
    return {
      status: "error",
      message:
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat menghapus project.",
    };
  }
}
