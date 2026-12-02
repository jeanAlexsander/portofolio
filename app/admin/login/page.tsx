import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { SetupNotice } from "@/components/admin/setup-notice";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getCurrentUser, isAllowedAdmin } from "@/lib/supabase/auth";

export const metadata: Metadata = {
  title: "Login admin",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (!isSupabaseConfigured) {
    return <SetupNotice />;
  }

  const user = await getCurrentUser();

  if (user && isAllowedAdmin(user.email)) {
    redirect("/admin");
  }

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-50 dark:opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[100px]"
      />

      <div className="relative w-full max-w-sm">
        <div className="mb-6 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-accent text-sm font-bold text-accent-foreground shadow-[0_12px_30px_-16px_var(--accent)]">
            JC
          </span>
          <h1 className="mt-4 text-xl font-semibold tracking-tight">
            Admin panel
          </h1>
          <p className="mt-1 text-sm text-muted">
            Masuk untuk mengelola project portofolio.
          </p>
        </div>

        <div className="card p-6">
          <LoginForm />
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-muted">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Hanya email admin yang diizinkan
        </p>

        <Link
          href="/"
          className="mt-6 flex items-center justify-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Kembali ke situs
        </Link>
      </div>
    </div>
  );
}
