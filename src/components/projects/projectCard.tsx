import type { Project } from "@/types/project";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="border-4 border-black bg-[#1a1a1a] p-6 shadow-[6px_6px_0px_#000]">
      <h3 className="text-xl font-black uppercase text-[#00ff99]">
        {project.title}
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        {project.description}
      </p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="border-2 border-[#00ff99] px-2 py-1 text-xs uppercase text-[#00ff99]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
