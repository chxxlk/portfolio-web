import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    title: "Pixel Portfolio",
    description:
      "A retro-styled personal site built with Next.js, Tailwind CSS, and Framer Motion.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    title: "Task Board",
    description:
      "A keyboard-friendly kanban board with drag-and-drop columns and local persistence.",
    tags: ["React", "State", "LocalStorage"],
  },
  {
    title: "Weather CLI",
    description:
      "A small command-line tool that fetches forecasts and prints them as pixel art.",
    tags: ["Node.js", "CLI", "API"],
  },
];
