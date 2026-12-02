import Link from "next/link";
import { ArrowLeft, Database, KeyRound, Terminal } from "lucide-react";

export function SetupNotice() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background p-5">
      <div className="card w-full max-w-xl p-7 md:p-9">
        <span className="inline-flex size-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <Database className="size-5" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-xl font-semibold tracking-tight">
          Supabase belum dikonfigurasi
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Halaman publik sudah berjalan memakai data contoh dari CV. Untuk
          mengaktifkan login, penyimpanan gambar, dan pengelolaan project,
          selesaikan tiga langkah berikut.
        </p>

        <ol className="mt-6 space-y-4 text-sm">
          <li className="flex gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-[10px] font-bold text-accent">
              1
            </span>
            <div>
              <p className="font-medium">Buat project Supabase</p>
              <p className="mt-1 text-muted">
                Buka supabase.com, buat project baru, lalu salin Project URL dan
                anon key dari Settings → API.
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-[10px] font-bold text-accent">
              2
            </span>
            <div className="min-w-0">
              <p className="font-medium">Jalankan skema database</p>
              <p className="mt-1 text-muted">
                Buka SQL Editor di Supabase, tempel isi file{" "}
                <code className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[11px]">
                  supabase/migrations/0001_init.sql
                </code>
                , lalu Run.
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-[10px] font-bold text-accent">
              3
            </span>
            <div className="min-w-0">
              <p className="font-medium">Isi variabel lingkungan</p>
              <p className="mt-1 text-muted">
                Salin <code className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[11px]">.env.example</code>{" "}
                menjadi <code className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[11px]">.env.local</code>,
                isi kredensial, lalu restart server.
              </p>
            </div>
          </li>
        </ol>

        <div className="mt-6 rounded-xl border border-border bg-surface-2/60 p-4 font-mono text-[11px] leading-relaxed text-muted">
          <p className="flex items-center gap-1.5 text-foreground">
            <Terminal className="size-3.5" aria-hidden="true" />
            Buat user admin
          </p>
          <p className="mt-2">
            Supabase Dashboard → Authentication → Users → Add user. Gunakan
            email yang sama dengan ADMIN_EMAIL.
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-foreground">
            <KeyRound className="size-3.5" aria-hidden="true" />
            Jangan commit file .env.local
          </p>
        </div>

        <Link href="/" className="btn btn-ghost mt-6">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Kembali ke situs
        </Link>
      </div>
    </div>
  );
}
