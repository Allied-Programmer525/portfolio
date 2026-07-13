"use client";

import { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Services } from "@/components/sections/Services";
import { Certificates } from "@/components/sections/Certificates";
import { Journey } from "@/components/sections/Journey";
import { CodingProfiles } from "@/components/sections/CodingProfiles";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { ScrollProgressBar } from "@/components/shared/ScrollProgressBar";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { BackToTop } from "@/components/shared/BackToTop";
import { CommandPalette } from "@/components/shared/CommandPalette";

export default function Home() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <>
      <LoadingScreen />
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Services />
        <Journey />
        <Certificates />
        <CodingProfiles />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
