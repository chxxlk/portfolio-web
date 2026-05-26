import Container from "@/components/layout/container";

export default function HomePage() {
  return (
    <section className="py-24">
      <Container>
        <div className="space-y-6">
          <p className="text-[#00ff99] uppercase tracking-widest">
            Fullstack Developer
          </p>

          <h1 className="max-w-3xl text-5xl font-black uppercase leading-tight">
            Building pixel-perfect interfaces with modern web technologies.
          </h1>

          <p className="max-w-2xl text-zinc-400">
            I build interactive experiences using Next.js, TypeScript,
            TailwindCSS, and a dangerous amount of caffeine.
          </p>
        </div>
      </Container>
    </section>
  );
}
