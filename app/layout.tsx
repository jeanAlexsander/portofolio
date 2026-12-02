import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { LocaleProvider } from "@/lib/i18n/provider";
import { getLocale } from "@/lib/i18n/server";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const description =
  "Portofolio Jean Alexsander Caesar, lulusan Informatika Universitas Atma Jaya Yogyakarta. Web developer full-stack dengan Next.js, React, TypeScript, dan Supabase.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Jean Alexsander Caesar — Web Developer (Full-Stack)",
    template: "%s — Jean Alexsander Caesar",
  },
  description,
  applicationName: "Portofolio Jean Alexsander Caesar",
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: [
    "Jean Alexsander Caesar",
    "web developer",
    "full-stack developer",
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "portofolio",
    "Universitas Atma Jaya Yogyakarta",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Jean Alexsander Caesar — Web Developer (Full-Stack)",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Jean Alexsander Caesar — Web Developer (Full-Stack)",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafc" },
    { media: "(prefers-color-scheme: dark)", color: "#17171f" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Web Developer (Full-Stack)",
    email: `mailto:${siteConfig.email}`,
    ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
    url: siteConfig.url,
    sameAs: [siteConfig.linkedin, siteConfig.github],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Atma Jaya Yogyakarta",
    },
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Laravel",
      "MySQL",
      "UI/UX Design",
    ],
  };

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={poppins.variable}
    >
      <body className="min-h-dvh">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
