import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { NotFoundView } from "@/components/site/not-found-view";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-[72px]">
        <NotFoundView />
      </main>
      <Footer />
    </>
  );
}
