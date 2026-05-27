import SectionTitel from "@/components/ui/sectionTitle";
import Container from "@/components/layout/container";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t-4 border-[#1a1a1a] py-32"
    >
      <Container>
        <SectionTitel subtitle="reach out" title="Contact" />
        <p className="mt-8 text-zinc-400">Contact form coming soon...</p>
      </Container>
    </section>
  );
}
