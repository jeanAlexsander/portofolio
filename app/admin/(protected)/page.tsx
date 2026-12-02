import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  FileText,
  Inbox,
  Plus,
  Send,
} from "lucide-react";
import { ProjectTable } from "@/components/admin/project-table";
import { CometBackground } from "@/components/admin/comet-background";
import { getProjectsForAdmin } from "@/lib/data/projects";
import { getUnreadMessageCount } from "@/lib/data/messages";

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const [projects, unread] = await Promise.all([
    getProjectsForAdmin(),
    getUnreadMessageCount(),
  ]);

  const published = projects.filter((project) => project.is_published).length;
  const drafts = projects.length - published;

  const stats = [
    { label: "Total project", value: projects.length, icon: FileText },
    { label: "Terbit", value: published, icon: Eye },
    { label: "Draf", value: drafts, icon: FileText },
    { label: "Pesan baru", value: unread, icon: Inbox },
  ];

  return (
    <div className="relative isolate mx-auto max-w-5xl">
      <CometBackground />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            Dashboard
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight">
            Daftar project
          </h1>
          <p className="mt-1 text-sm text-muted">
            Kelola project yang tampil di halaman publik.
          </p>
        </div>
        <Link href="/admin/projects/new" className="btn btn-primary">
          <Plus className="size-4" aria-hidden="true" />
          Tambah project
        </Link>
      </div>

      {(params.status === "created" || params.status === "updated") && (
        <p
          role="status"
          className="mt-5 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-sm text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          Project berhasil {params.status === "created" ? "ditambahkan" : "diperbarui"} dan sudah tampil di halaman publik.
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {stat.label}
                </span>
                <Icon className="size-3.5 text-accent" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-semibold tracking-tight">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold">Semua project</h2>
          <Link
            href="/admin/messages"
            className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
          >
            <Send className="size-3.5" aria-hidden="true" />
            Buka pesan
          </Link>
        </div>
        <ProjectTable projects={projects} />
      </div>
    </div>
  );
}
