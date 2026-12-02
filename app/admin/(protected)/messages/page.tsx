import type { Metadata } from "next";
import { MessagesList } from "@/components/admin/messages-list";
import { getMessagesForAdmin } from "@/lib/data/messages";

export const metadata: Metadata = {
  title: "Pesan",
  robots: { index: false, follow: false },
};

export default async function AdminMessagesPage() {
  const messages = await getMessagesForAdmin();
  const unread = messages.filter((message) => !message.is_read).length;

  return (
    <div className="mx-auto max-w-3xl">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
        Inbox
      </p>
      <h1 className="mt-1.5 text-2xl font-semibold tracking-tight">Pesan</h1>
      <p className="mt-1 text-sm text-muted">
        {messages.length} pesan total, {unread} belum dibaca.
      </p>

      <div className="mt-6">
        <MessagesList messages={messages} />
      </div>
    </div>
  );
}
