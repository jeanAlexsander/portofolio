"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
} from "@/components/icons/brand-icons";
import { ContactForm } from "@/components/site/contact-form";
import { SectionHeading } from "@/components/site/section-heading";
import { useI18n } from "@/lib/i18n/provider";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function Contact({ formEnabled }: { formEnabled: boolean }) {
  const { t, locale } = useI18n();
  const waLink = whatsappLink(
    locale === "id"
      ? "Halo Jean, saya ingin berdiskusi."
      : "Hi Jean, I would like to discuss a project.",
  );

  const channels = [
    {
      label: t.contact.email,
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      external: false,
    },
    ...(waLink
      ? [
          {
            label: t.contact.whatsapp,
            value: siteConfig.phoneDisplay ?? siteConfig.phone ?? "",
            href: waLink,
            icon: MessageCircle,
            external: true,
          },
        ]
      : []),
    {
      label: t.contact.linkedin,
      value: siteConfig.linkedinLabel,
      href: siteConfig.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
    {
      label: t.contact.github,
      value: siteConfig.githubLabel,
      href: siteConfig.github,
      icon: GithubIcon,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          <div className="flex min-w-0 flex-col gap-3">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className="card group flex items-center gap-4 p-3.5 transition-colors hover:border-accent/40 sm:p-4"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {channel.label}
                    </span>
                    <span className="mt-0.5 block break-words text-sm font-medium">
                      {channel.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              );
            })}

            <div className="mt-2 rounded-xl border border-dashed border-border p-4">
              <p className="text-xs leading-relaxed text-muted">
                {t.contact.formNote}
              </p>
            </div>
          </div>

          {formEnabled ? (
            <ContactForm />
          ) : (
            <div className="card flex min-w-0 flex-col items-start justify-center gap-4 p-5 sm:p-7">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Send className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold tracking-tight">
                  {t.contact.formTitle}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {t.contact.fallback}
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                  "Halo Jean",
                )}`}
                className="btn btn-primary"
              >
                <Mail className="size-4" aria-hidden="true" />
                {t.contact.mailto}
              </a>
              <Link
                href="/admin/login"
                className="font-mono text-[10px] uppercase tracking-wider text-muted transition-colors hover:text-foreground"
              >
                Admin
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
