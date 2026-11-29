import SectionTitel from "@/components/ui/sectionTitle";
import Container from "@/components/layout/container";
import ProjectGrid from "@/components/projects/projectGrid";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t-4 border-[#1a1a1a] py-32"
    >
      <Container>
        <SectionTitel subtitle="works" title="Projects" />
        <ProjectGrid />
      </Container>
    </section>
  );
}
