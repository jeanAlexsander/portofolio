export type Locale = "id" | "en";

export type Localized = {
  id: string;
  en: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  title_en: string | null;
  summary: string;
  summary_en: string | null;
  description: string;
  description_en: string | null;
  role: string | null;
  role_en: string | null;
  tech_stack: string[];
  demo_url: string | null;
  repo_url: string | null;
  cover_image: string | null;
  gallery: string[];
  period: string | null;
  is_published: boolean;
  sort_order: number;
  created_at: string;
};

export function projectText(
  project: Project,
  field: "title" | "summary" | "description" | "role",
  locale: Locale,
): string {
  if (locale === "en") {
    const translated = project[`${field}_en`];
    if (translated && translated.trim().length > 0) return translated;
  }
  return project[field] ?? "";
}

export type ActionResult = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};
