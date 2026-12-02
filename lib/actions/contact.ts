"use server";

import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { contactSchema, fieldErrorsFrom } from "@/lib/validations";

export async function submitContactMessage(
  _previous: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const honeypot = String(formData.get("website") ?? "");
  if (honeypot.length > 0) {
    return { status: "success" };
  }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    website: honeypot,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa kembali isian formulir.",
      fieldErrors: fieldErrorsFrom(parsed.error),
    };
  }

  if (!isSupabaseConfigured) {
    return {
      status: "error",
      message:
        "Formulir belum aktif karena Supabase belum dikonfigurasi. Silakan kirim email langsung.",
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("contact_messages").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
    });

    if (error) {
      console.error("Gagal menyimpan pesan kontak:", error.message);
      return {
        status: "error",
        message:
          "Pesan gagal dikirim. Coba lagi, atau kirim langsung lewat email.",
      };
    }

    return { status: "success" };
  } catch (error) {
    console.error("Gagal menghubungi Supabase:", error);
    return {
      status: "error",
      message: "Pesan gagal dikirim. Coba lagi beberapa saat lagi.",
    };
  }
}
