import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { SetupNotice } from "@/components/admin/setup-notice";
import { getUnreadMessageCount } from "@/lib/data/messages";
import { getCurrentUser, isAllowedAdmin } from "@/lib/supabase/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured) {
    return <SetupNotice />;
  }

  const user = await getCurrentUser();

  if (!user) {
    redirect("/admin/login");
  }

  if (!isAllowedAdmin(user.email)) {
    redirect("/admin/login?error=forbidden");
  }

  const unread = await getUnreadMessageCount();

  return (
    <AdminShell email={user.email ?? ""} unread={unread}>
      {children}
    </AdminShell>
  );
}
