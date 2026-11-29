import type { Skill } from "@/types/skill";

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <li className="flex items-center justify-between border-4 border-black bg-[#1a1a1a] px-4 py-3 shadow-[4px_4px_0px_#000]">
      <span className="text-sm font-black uppercase">{skill.name}</span>
      <span className="text-xs uppercase text-[#00ff99]">{skill.level}</span>
    </li>
  );
}
