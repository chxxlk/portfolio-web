import SectionTitel from "@/components/ui/sectionTitle";
import Container from "@/components/layout/container";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t-4 border-[#1a1a1a] py-32"
    >
      <Container>
        <SectionTitel subtitle="whoami" title="About Me" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
          Full-stack developer passionate about building modern, pixel-perfect web experiences.
        </p>
      </Container>
    </section>
  );
}
