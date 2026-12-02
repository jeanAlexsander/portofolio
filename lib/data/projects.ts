import { cache } from "react";
import { seedProjects } from "@/data/seed-projects";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";

function sortProjects(projects: Project[]) {
  return [...projects].sort((a, b) => {
    if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
    return b.created_at.localeCompare(a.created_at);
  });
}

/**
 * Error `DYNAMIC_SERVER_USAGE` dilempar Next saat halaman dicoba
 * diprerender statis padahal memakai cookies(). Error ini harus
 * dibiarkan naik, bukan dianggap kegagalan koneksi Supabase.
 */
function isDynamicUsageError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof (error as { digest?: unknown }).digest === "string" &&
    (error as { digest: string }).digest.startsWith("DYNAMIC_SERVER_USAGE")
  );
}

function normalizeProject(row: Record<string, unknown>): Project {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title ?? ""),
    title_en: (row.title_en as string | null) ?? null,
    summary: String(row.summary ?? ""),
    summary_en: (row.summary_en as string | null) ?? null,
    description: String(row.description ?? ""),
    description_en: (row.description_en as string | null) ?? null,
    role: (row.role as string | null) ?? null,
    role_en: (row.role_en as string | null) ?? null,
    tech_stack: Array.isArray(row.tech_stack) ? (row.tech_stack as string[]) : [],
    demo_url: (row.demo_url as string | null) ?? null,
    repo_url: (row.repo_url as string | null) ?? null,
    cover_image: (row.cover_image as string | null) ?? null,
    gallery: Array.isArray(row.gallery) ? (row.gallery as string[]) : [],
    period: (row.period as string | null) ?? null,
    is_published: Boolean(row.is_published ?? true),
    sort_order: Number(row.sort_order ?? 0),
    created_at: String(row.created_at ?? new Date().toISOString()),
  };
}

export async function getPublishedProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured) {
    return sortProjects(seedProjects.filter((project) => project.is_published));
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gagal memuat project:", error.message);
      return sortProjects(seedProjects.filter((project) => project.is_published));
    }

    if (!data || data.length === 0) return [];

    return data.map(normalizeProject);
  } catch (error) {
    if (isDynamicUsageError(error)) throw error;
    console.error("Gagal menghubungi Supabase:", error);
    return sortProjects(seedProjects.filter((project) => project.is_published));
  }
}

export const getProjectBySlug = cache(async (slug: string): Promise<Project | null> => {
  if (!isSupabaseConfigured) {
    return (
      seedProjects.find(
        (project) => project.slug === slug && project.is_published,
      ) ?? null
    );
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (error) {
      console.error("Gagal memuat detail project:", error.message);
      return null;
    }

    return data ? normalizeProject(data) : null;
  } catch (error) {
    if (isDynamicUsageError(error)) throw error;
    console.error("Gagal menghubungi Supabase:", error);
    return null;
  }
});

export async function getProjectsForAdmin(): Promise<Project[]> {
  if (!isSupabaseConfigured) return [];

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Gagal memuat project admin:", error.message);
    return [];
  }

  return (data ?? []).map(normalizeProject);
}

export async function getProjectByIdForAdmin(
  id: string,
): Promise<Project | null> {
  if (!isSupabaseConfigured) return null;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Gagal memuat project:", error.message);
    return null;
  }

  return data ? normalizeProject(data) : null;
}
