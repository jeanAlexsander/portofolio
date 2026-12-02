import type { Metadata } from "next";
import { ProjectForm } from "@/components/admin/project-form";

export const metadata: Metadata = {
  title: "Tambah project",
  robots: { index: false, follow: false },
};

export default function NewProjectPage() {
  return <ProjectForm mode="create" />;
}
