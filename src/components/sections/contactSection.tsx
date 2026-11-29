import SectionTitel from "@/components/ui/sectionTitle";
import Container from "@/components/layout/container";
import ContactForm from "@/components/contact/contactForm";
import SocialLink from "@/components/contact/socialLink";
import { socials } from "@/data/social";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t-4 border-[#1a1a1a] py-32"
    >
      <Container>
        <SectionTitel subtitle="reach out" title="Contact" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
          Have a project or a question? Send a message and I&apos;ll get back to
          you.
        </p>
        <ContactForm />
        <div className="mt-8 flex flex-wrap gap-4">
          {socials.map((social) => (
            <SocialLink key={social.label} {...social} />
          ))}
        </div>
      </Container>
    </section>
  );
}
