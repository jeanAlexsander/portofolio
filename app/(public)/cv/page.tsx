import type { Metadata } from "next";
import { CvView } from "@/components/site/cv-view";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Curriculum Vitae Jean Alexsander Caesar, web developer full-stack lulusan Informatika Universitas Atma Jaya Yogyakarta.",
  alternates: { canonical: "/cv" },
};

export default function CvPage() {
  return <CvView />;
}
