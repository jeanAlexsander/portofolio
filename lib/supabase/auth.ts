import type { User } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "./server";
import { adminEmail, isSupabaseConfigured } from "./config";

export function isAllowedAdmin(email: string | null | undefined) {
  if (!email) return false;
  if (!adminEmail) return true;
  return email.toLowerCase() === adminEmail;
}

export async function getCurrentUser(): Promise<User | null> {
  if (!isSupabaseConfigured) return null;

  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase belum dikonfigurasi.");
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isAllowedAdmin(user.email)) {
    throw new Error("Anda tidak memiliki akses admin.");
  }

  return { supabase, user };
}
