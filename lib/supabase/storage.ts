import type { SupabaseClient } from "@supabase/supabase-js";
import { PROJECT_IMAGE_BUCKET } from "./config";
import { createSupabaseAdminClient } from "./admin";

export const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const EXTENSION_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Format gambar harus JPG, PNG, atau WebP.";
  }
  if (file.size > MAX_IMAGE_SIZE) {
    return "Ukuran gambar maksimal 2 MB.";
  }
  if (file.size === 0) {
    return "File gambar kosong.";
  }
  return null;
}

export async function uploadProjectImage(
  supabase: SupabaseClient,
  file: File,
  userId: string,
  slug: string,
): Promise<string> {
  const extension = EXTENSION_BY_TYPE[file.type] ?? "jpg";
  const path = `${userId}/${slug}/${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(PROJECT_IMAGE_BUCKET)
    .upload(path, file, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (error) {
    throw new Error(`Gagal mengunggah gambar: ${error.message}`);
  }

  const { data } = supabase.storage
    .from(PROJECT_IMAGE_BUCKET)
    .getPublicUrl(path);

  return data.publicUrl;
}

export function storagePathFromPublicUrl(url: string): string | null {
  const marker = `/storage/v1/object/public/${PROJECT_IMAGE_BUCKET}/`;
  const index = url.indexOf(marker);
  if (index === -1) return null;

  const path = url.slice(index + marker.length).split("?")[0];
  return path ? decodeURIComponent(path) : null;
}

export async function deleteProjectImages(
  supabase: SupabaseClient,
  urls: (string | null | undefined)[],
) {
  const paths = urls
    .filter((url): url is string => Boolean(url))
    .map(storagePathFromPublicUrl)
    .filter((path): path is string => Boolean(path));

  if (paths.length === 0) return;

  const client = createSupabaseAdminClient() ?? supabase;
  const { error } = await client.storage
    .from(PROJECT_IMAGE_BUCKET)
    .remove(paths);

  if (error) {
    console.error("Gagal menghapus gambar project:", error.message);
  }
}
