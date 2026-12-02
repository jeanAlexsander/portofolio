import { createClient } from "@supabase/supabase-js";
import {
  supabaseServiceRoleKey,
  supabaseUrl,
} from "./config";

/**
 * Klien dengan service role. Hanya dipakai di server untuk membersihkan file
 * Storage. Jangan pernah diimpor dari komponen klien.
 */
export function createSupabaseAdminClient() {
  if (!supabaseUrl || !supabaseServiceRoleKey) return null;

  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
