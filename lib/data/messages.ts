import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ContactMessage } from "@/lib/types";

function normalize(row: Record<string, unknown>): ContactMessage {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    email: String(row.email ?? ""),
    message: String(row.message ?? ""),
    is_read: Boolean(row.is_read),
    created_at: String(row.created_at ?? new Date().toISOString()),
  };
}

export async function getMessagesForAdmin(): Promise<ContactMessage[]> {
  if (!isSupabaseConfigured) return [];

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("id, name, email, message, is_read, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Gagal memuat pesan:", error.message);
    return [];
  }

  return (data ?? []).map(normalize);
}

export async function getUnreadMessageCount(): Promise<number> {
  if (!isSupabaseConfigured) return 0;

  const supabase = await createSupabaseServerClient();
  const { count, error } = await supabase
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("is_read", false);

  if (error) return 0;
  return count ?? 0;
}
