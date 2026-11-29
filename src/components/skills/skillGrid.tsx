import SkillCard from "@/components/skills/skillCard";
import { skills } from "@/data/skills";

export default function SkillGrid() {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill) => (
        <SkillCard key={skill.name} skill={skill} />
      ))}
    </ul>
  );
}
