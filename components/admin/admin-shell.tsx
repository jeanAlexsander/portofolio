"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  FolderKanban,
  Inbox,
  LogOut,
  Plus,
} from "lucide-react";
import { signOutAction } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/admin", label: "Daftar project", icon: FolderKanban, exact: true },
  { href: "/admin/messages", label: "Pesan", icon: Inbox, exact: false },
];

export function AdminShell({
  children,
  email,
  unread,
}: {
  children: React.ReactNode;
  email: string;
  unread: number;
}) {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-border bg-surface/60 lg:flex">
        <div className="border-b border-border px-5 py-5">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-accent font-mono text-xs font-bold text-accent-foreground">
              JC
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold">Admin panel</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Portofolio
              </span>
            </span>
          </Link>
        </div>

        <div className="px-4 py-5">
          <Link
            href="/admin/projects/new"
            className="btn btn-primary w-full !justify-start"
          >
            <Plus className="size-4" aria-hidden="true" />
            Tambah project
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-3" aria-label="Navigasi admin">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-accent-soft font-medium text-foreground"
                    : "text-muted hover:bg-surface-2 hover:text-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span className="flex-1">{item.label}</span>
                {item.href === "/admin/messages" && unread > 0 && (
                  <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold text-accent-foreground">
                    {unread}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-border p-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
            Lihat situs
          </Link>
          <div className="px-3 pb-1 pt-2">
            <p className="truncate font-mono text-[10px] text-muted">{email}</p>
          </div>
          <form action={signOutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Keluar
            </button>
          </form>
        </div>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between gap-2 px-4 py-3">
            <Link href="/admin" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent font-mono text-[10px] font-bold text-accent-foreground">
                JC
              </span>
              <span className="text-sm font-semibold">Admin</span>
            </Link>
            <div className="flex items-center gap-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href, item.exact);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    className={cn(
                      "relative inline-flex size-9 items-center justify-center rounded-lg",
                      active
                        ? "bg-accent-soft text-accent"
                        : "text-muted hover:bg-surface-2",
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {item.href === "/admin/messages" && unread > 0 && (
                      <span className="absolute right-1 top-1 size-1.5 rounded-full bg-accent" />
                    )}
                  </Link>
                );
              })}
              <form action={signOutAction}>
                <button
                  type="submit"
                  aria-label="Keluar"
                  className="inline-flex size-9 items-center justify-center rounded-lg text-muted hover:bg-red-500/10 hover:text-red-500"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </header>

        <main className="p-4 md:p-7 lg:p-9">{children}</main>
      </div>
    </div>
  );
}
