import HomeHero from "@/components/sections/homeHero";
import AboutSection from "@/components/sections/aboutSection";
import ProjectsSection from "@/components/sections/projectsSection";
import SkillsSection from "@/components/sections/skillsSection";
import ContactSection from "@/components/sections/contactSection";

export default function HomePage() {
  return (
    <>
      <section id="home">
        <HomeHero />
      </section>
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
