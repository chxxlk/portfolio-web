import ProjectCard from "@/components/projects/projectCard";
import { projects } from "@/data/projects";

export default function ProjectGrid() {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>
  );
}
