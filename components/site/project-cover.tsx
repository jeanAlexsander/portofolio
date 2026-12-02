import Image from "next/image";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const palettes = [
  ["oklch(0.56 0.2 265)", "oklch(0.33 0.11 300)"],
  ["oklch(0.55 0.12 195)", "oklch(0.32 0.09 225)"],
  ["oklch(0.65 0.15 65)", "oklch(0.42 0.13 25)"],
  ["oklch(0.58 0.18 15)", "oklch(0.38 0.12 340)"],
  ["oklch(0.56 0.13 155)", "oklch(0.32 0.09 180)"],
  ["oklch(0.58 0.17 300)", "oklch(0.35 0.12 330)"],
];

function hash(value: string) {
  let total = 0;
  for (let index = 0; index < value.length; index += 1) {
    total = (total + value.charCodeAt(index) * (index + 7)) % 997;
  }
  return total;
}

function initials(title: string) {
  return title
    .replace(/[—–-]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function ProjectCover({
  project,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority = false,
}: {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (project.cover_image) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={project.cover_image}
          alt={`Sampul project ${project.title}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  const [from, to] = palettes[hash(project.slug) % palettes.length];

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
      role="img"
      aria-label={`Ilustrasi sampul project ${project.title}`}
    >
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
      <div className="absolute -right-10 -top-12 size-44 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-16 -left-10 size-44 rounded-full bg-black/20 blur-2xl" />

      <div className="relative flex h-full flex-col justify-between p-4 md:p-5">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-white/45" />
          <span className="size-2 rounded-full bg-white/30" />
          <span className="size-2 rounded-full bg-white/20" />
        </div>

        <div className="flex flex-1 items-center justify-center">
          <span className="font-mono text-4xl font-bold tracking-tight text-white/90 md:text-5xl">
            {initials(project.title)}
          </span>
        </div>

        <div className="flex items-end justify-between gap-3">
          <span className="line-clamp-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
            {project.tech_stack.slice(0, 2).join(" · ")}
          </span>
          {project.period && (
            <span className="shrink-0 font-mono text-[10px] text-white/60">
              {project.period.split("–")[1]?.trim() ?? project.period}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
