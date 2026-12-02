"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase/auth";
import type { ActionResult } from "@/lib/types";

export async function setMessageReadAction(
  id: string,
  isRead: boolean,
): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: isRead })
      .eq("id", id);

    if (error) {
      return { status: "error", message: error.message };
    }

    revalidatePath("/admin/messages");
    return { status: "success" };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Gagal memperbarui pesan.",
    };
  }
}

export async function deleteMessageAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);

    if (error) {
      return { status: "error", message: error.message };
    }

    revalidatePath("/admin/messages");
    return { status: "success", message: "Pesan dihapus." };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Gagal menghapus pesan.",
    };
  }
}
