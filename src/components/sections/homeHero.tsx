"use client";

import { motion } from "framer-motion";

import Container from "@/components/layout/container";
import PixelButton from "@/components/ui/button";
import RetroGrid from "@/components/ui/retroGrid";

export default function HomeHero() {
  return (
    <section
      className="
        relative
        overflow-hidden
        py-32
      "
    >
      <RetroGrid />

      <Container>
        <div className="relative z-10 max-w-4xl space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="
              text-sm
              uppercase
              tracking-[0.4em]
              text-[#00ff99]
            "
          >
            FULLSTACK DEVELOPER
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="
              text-5xl
              font-black
              uppercase
              leading-tight
              md:text-7xl
            "
          >
            Building Modern
            <br />
            Pixel Interfaces
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="
              max-w-2xl
              text-lg
              leading-relaxed
              text-zinc-400
            "
          >
            I create fast, interactive, and visually striking web experiences
            using Next.js, TypeScript, and modern frontend architecture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1 }}
            className="flex flex-wrap gap-4"
          >
            <PixelButton href="#projects">View Projects</PixelButton>

            <PixelButton href="#contact">Contact Me</PixelButton>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
