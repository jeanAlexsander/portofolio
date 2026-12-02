import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { Education } from "@/components/site/education";
import { Experience } from "@/components/site/experience";
import { Hero } from "@/components/site/hero";
import { ProjectsSection } from "@/components/site/projects-section";
import { Skills } from "@/components/site/skills";
import { getPublishedProjects } from "@/lib/data/projects";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default async function HomePage() {
  const projects = await getPublishedProjects();

  return (
    <>
      <Hero />
      <About />
      <ProjectsSection projects={projects} />
      <Experience />
      <Skills />
      <Education />
      <Contact formEnabled={isSupabaseConfigured} />
    </>
  );
}
