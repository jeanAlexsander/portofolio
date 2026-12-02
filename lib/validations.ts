import { z } from "zod";

const optionalText = (max: number) =>
  z.string().trim().max(max, `Maksimal ${max} karakter.`).optional().default("");

const optionalUrl = z
  .string()
  .trim()
  .max(500, "URL terlalu panjang.")
  .refine(
    (value) => value === "" || /^https?:\/\/[^\s]+$/i.test(value),
    "URL harus diawali http:// atau https://",
  )
  .optional()
  .default("");

export const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Judul minimal 3 karakter.")
    .max(160, "Judul maksimal 160 karakter."),
  slug: z
    .string()
    .trim()
    .min(3, "Slug minimal 3 karakter.")
    .max(160, "Slug maksimal 160 karakter.")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.",
    ),
  title_en: optionalText(160),
  summary: z
    .string()
    .trim()
    .min(10, "Deskripsi singkat minimal 10 karakter.")
    .max(400, "Deskripsi singkat maksimal 400 karakter."),
  summary_en: optionalText(400),
  description: optionalText(10000),
  description_en: optionalText(10000),
  role: optionalText(120),
  role_en: optionalText(120),
  tech_stack: z
    .array(z.string().trim().min(1).max(40))
    .min(1, "Isi minimal satu teknologi.")
    .max(24, "Maksimal 24 teknologi."),
  demo_url: optionalUrl,
  repo_url: optionalUrl,
  period: optionalText(80),
  is_published: z.boolean(),
});

export type ProjectInput = z.infer<typeof projectSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(120, "Nama maksimal 120 karakter."),
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi.")
    .max(200, "Email terlalu panjang.")
    .email("Format email tidak valid."),
  message: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter.")
    .max(4000, "Pesan maksimal 4000 karakter."),
  website: z.string().max(0, "Spam terdeteksi.").optional().default(""),
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi.")
    .email("Format email tidak valid."),
  password: z.string().min(6, "Password minimal 6 karakter."),
});

export function fieldErrorsFrom(error: z.ZodError) {
  const flat = z.flattenError(error);
  return flat.fieldErrors as Record<string, string[]>;
}
