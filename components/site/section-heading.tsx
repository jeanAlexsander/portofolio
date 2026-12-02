import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  action,
  id,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  action?: ReactNode;
  id?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-8 flex flex-col gap-3 sm:mb-10 sm:gap-4 md:mb-12",
        align === "center" && "items-center text-center",
        Boolean(action) && "md:flex-row md:items-end md:justify-between",
      )}
    >
      <div
        className={cn(
          "max-w-2xl",
          align === "center" && "mx-auto flex flex-col items-center",
        )}
      >
        <span className="eyebrow" id={id}>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          {eyebrow}
        </span>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl md:text-[2.1rem] md:leading-[1.15]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
