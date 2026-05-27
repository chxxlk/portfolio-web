import SectionTitel from "@/components/ui/sectionTitle";
import Container from "@/components/layout/container";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t-4 border-[#1a1a1a] py-32"
    >
      <Container>
        <SectionTitel subtitle="toolkit" title="Skills" />
        <p className="mt-8 text-zinc-400">Skills coming soon...</p>
      </Container>
    </section>
  );
}
