import ProjectSearch from "./project-search";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects | My First Site",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}
