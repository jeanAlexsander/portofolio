import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { ScrollBackground } from "@/components/site/scroll-background";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { SkipLink } from "@/components/site/skip-link";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SkipLink />
      <ScrollBackground />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="pt-16 md:pt-[72px] print:pt-0">
        {children}
      </main>
      <Footer />
    </>
  );
}
