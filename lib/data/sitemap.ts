import { createClient } from "@supabase/supabase-js";
import { seedProjects } from "@/data/seed-projects";
import {
  isSupabaseConfigured,
  supabaseAnonKey,
  supabaseUrl,
} from "@/lib/supabase/config";

export async function getProjectSlugs() {
  if (!isSupabaseConfigured) {
    return seedProjects
      .filter((project) => project.is_published)
      .map((project) => ({
        slug: project.slug,
        created_at: project.created_at,
      }));
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await supabase
      .from("projects")
      .select("slug, created_at")
      .eq("is_published", true);

    if (error) {
      console.error("Gagal memuat slug untuk sitemap:", error.message);
      return [];
    }

    return data ?? [];
  } catch (error) {
    console.error("Gagal menghubungi Supabase untuk sitemap:", error);
    return [];
  }
}
