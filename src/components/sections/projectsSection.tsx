import SectionTitel from "@/components/ui/sectionTitle";
import Container from "@/components/layout/container";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t-4 border-[#1a1a1a] py-32"
    >
      <Container>
        <SectionTitel subtitle="works" title="Projects" />
        <p className="mt-8 text-zinc-400">Projects coming soon...</p>
      </Container>
    </section>
  );
}
